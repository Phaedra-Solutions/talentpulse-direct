'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { CountryCode, parsePhoneNumberFromString } from 'libphonenumber-js/max';
import {
  ALL_COUNTRIES,
  CountryInfo,
  getCountryExampleE164,
  validateInternationalPhone,
} from '@/lib/countries-data';
import { ChevronDown, Search, Check, AlertCircle } from 'lucide-react';

export interface PhoneInputWithCountryProps {
  value: string;
  onChange: (value: string, isValid: boolean, countryCode: CountryCode) => void;
  onBlur?: () => void;
  name?: string;
  id?: string;
  label?: string;
  placeholder?: string;
  defaultCountry?: CountryCode;
  allowTollFree?: boolean;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
}

const COUNTRIES_BY_LONGEST_DIAL_CODE = [...ALL_COUNTRIES].sort(
  (a, b) => b.dialCode.length - a.dialCode.length
);

const TERRITORY_TO_PRIMARY_COUNTRY: Partial<Record<CountryCode, CountryCode>> = {
  GG: 'GB',
  JE: 'GB',
  IM: 'GB',
  AC: 'SH',
  TA: 'SH',
  VA: 'IT',
  CC: 'AU',
  CX: 'AU',
};

function sanitizeE164Input(raw: string): string {
  const trimmed = raw.trimStart();
  const hasPlus = trimmed.startsWith('+');
  const digitsOnly = trimmed.replace(/\D/g, '');
  if (!hasPlus) {
    return digitsOnly.slice(0, 15);
  }
  return `+${digitsOnly.slice(0, 15)}`;
}

function detectCountryFromInternationalInput(
  rawValue: string,
  currentCountry: CountryCode
): CountryCode {
  const sanitized = sanitizeE164Input(rawValue);
  if (!sanitized.startsWith('+')) return currentCountry;

  const currentInfo = ALL_COUNTRIES.find((c) => c.code === currentCountry);

  const parsed = parsePhoneNumberFromString(sanitized);
  if (parsed?.country) {
    const callingDial = parsed.countryCallingCode ? `+${parsed.countryCallingCode}` : null;
    if (callingDial && currentInfo?.dialCode === callingDial) {
      // Avoid switching from primary country (e.g. GB -> GG) on shared dial codes
      // unless parsed number is explicitly valid for a distinct sovereign code (like US vs CA)
      if (TERRITORY_TO_PRIMARY_COUNTRY[parsed.country] === currentCountry) {
        return currentCountry;
      }
      if (!parsed.isValid()) {
        return currentCountry;
      }
    }
    return parsed.country;
  }

  if (parsed?.countryCallingCode) {
    const callingDial = `+${parsed.countryCallingCode}`;
    if (currentInfo?.dialCode === callingDial) {
      return currentCountry;
    }
    const matched = ALL_COUNTRIES.find((c) => c.dialCode === callingDial);
    if (matched) return matched.code;
  }

  const longestMatch = COUNTRIES_BY_LONGEST_DIAL_CODE.find((c) =>
    sanitized.startsWith(c.dialCode)
  );

  if (longestMatch) {
    if (currentInfo && currentInfo.dialCode === longestMatch.dialCode) {
      return currentCountry;
    }
    return longestMatch.code;
  }

  return currentCountry;
}

function stripDialCodePrefix(rawInput: string, currentDialCode: string): string {
  const sanitized = sanitizeE164Input(rawInput);
  if (!sanitized.startsWith('+')) return sanitized;

  const parsed = parsePhoneNumberFromString(sanitized);
  if (parsed?.nationalNumber) {
    return parsed.nationalNumber;
  }

  if (sanitized.startsWith(currentDialCode)) {
    return sanitized.slice(currentDialCode.length);
  }

  const matchedPrefix = COUNTRIES_BY_LONGEST_DIAL_CODE.find((c) =>
    sanitized.startsWith(c.dialCode)
  );
  if (matchedPrefix) {
    return sanitized.slice(matchedPrefix.dialCode.length);
  }

  return sanitized.replace(/^\+\d*/, '');
}

function buildCanonicalE164Value(
  sanitizedInput: string,
  countryInfo: CountryInfo,
  validation: ReturnType<typeof validateInternationalPhone>
): string {
  if (!sanitizedInput || !/\d/.test(sanitizedInput)) {
    return '';
  }

  if (validation.isValid && validation.e164) {
    return validation.e164;
  }

  if (sanitizedInput.startsWith('+') || sanitizedInput.startsWith('00')) {
    return sanitizedInput;
  }

  return `${countryInfo.dialCode}${sanitizedInput}`;
}

export function PhoneInputWithCountry({
  value,
  onChange,
  onBlur,
  name = 'phone',
  id,
  label,
  placeholder,
  defaultCountry = 'US',
  allowTollFree = false,
  error,
  required = false,
  disabled = false,
  className = '',
}: PhoneInputWithCountryProps) {
  const [selectedCountry, setSelectedCountry] = useState<CountryCode>(() =>
    value && value.trim().startsWith('+')
      ? detectCountryFromInternationalInput(value, defaultCountry)
      : defaultCountry
  );
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [localInput, setLocalInput] = useState(() => sanitizeE164Input(value || ''));
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const [prevValue, setPrevValue] = useState(value);
  const [lastEmitted, setLastEmitted] = useState<string | null>(null);
  if (value !== prevValue) {
    setPrevValue(value);
    if (value === lastEmitted) {
      setLastEmitted(null);
    } else {
      setLastEmitted(null);
      const nextSanitized = sanitizeE164Input(value || '');
      setLocalInput(nextSanitized);
      if (nextSanitized.startsWith('+')) {
        const matchedCountry = detectCountryFromInternationalInput(nextSanitized, selectedCountry);
        if (matchedCountry !== selectedCountry) {
          setSelectedCountry(matchedCountry);
        }
      }
    }
  }

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      setTimeout(() => searchInputRef.current?.focus(), 50);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const currentCountry = useMemo(() => {
    return (
      ALL_COUNTRIES.find((c) => c.code === selectedCountry) ||
      ALL_COUNTRIES.find((c) => c.code === 'US')!
    );
  }, [selectedCountry]);

  const exampleE164 = useMemo(
    () => getCountryExampleE164(currentCountry.code),
    [currentCountry.code]
  );

  // Filtered countries based on user search
  const filteredCountries = useMemo(() => {
    if (!searchQuery.trim()) return ALL_COUNTRIES;
    const q = searchQuery.toLowerCase().trim();
    return ALL_COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.dialCode.includes(q) ||
        c.code.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  // Handle typing / pasting inside phone input (strictly enforces E.164 characters)
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const sanitized = sanitizeE164Input(e.target.value);

    let targetCountry = selectedCountry;
    if (sanitized.startsWith('+')) {
      targetCountry = detectCountryFromInternationalInput(sanitized, selectedCountry);
      if (targetCountry !== selectedCountry) {
        setSelectedCountry(targetCountry);
      }
    }

    const targetCountryInfo =
      ALL_COUNTRIES.find((c) => c.code === targetCountry) || currentCountry;

    setLocalInput(sanitized);

    const validation = validateInternationalPhone(sanitized, targetCountry, allowTollFree);
    const emittedValue = buildCanonicalE164Value(sanitized, targetCountryInfo, validation);
    setLastEmitted(emittedValue);
    onChange(emittedValue, validation.isValid, targetCountry);
  };

  // Select a new country from dropdown
  const handleSelectCountry = (country: CountryInfo) => {
    const oldDialCode = currentCountry.dialCode;
    const subscriberPart = stripDialCodePrefix(localInput, oldDialCode);

    setSelectedCountry(country.code);
    setIsOpen(false);
    setSearchQuery('');

    const nextLocalInput = subscriberPart
      ? `${country.dialCode}${subscriberPart}`.slice(0, 16)
      : country.dialCode;

    setLocalInput(nextLocalInput);

    const validation = validateInternationalPhone(nextLocalInput, country.code, allowTollFree);
    const emittedValue = buildCanonicalE164Value(nextLocalInput, country, validation);
    setLastEmitted(emittedValue);
    onChange(emittedValue, validation.isValid, country.code);
  };

  const validationResult = useMemo(() => {
    if (!localInput.trim()) return null;
    return validateInternationalPhone(localInput, selectedCountry, allowTollFree);
  }, [localInput, selectedCountry, allowTollFree]);

  const handleInputBlur = () => {
    if (validationResult?.isValid && validationResult.e164 && localInput !== validationResult.e164) {
      setLocalInput(validationResult.e164);
    }
    onBlur?.();
  };

  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label
          htmlFor={id || name}
          className="block font-mono text-xs uppercase font-bold text-[#111113] flex items-center justify-between gap-2"
        >
          <span>
            {label} {required && <span className="text-[#FF4D00]">*</span>}
          </span>
          {validationResult && (
            <span
              className={`text-[10px] uppercase font-mono tracking-wider font-semibold shrink-0 ${
                validationResult.isValid ? 'text-emerald-700' : 'text-[#FF4D00]'
              }`}
            >
              {validationResult.isValid ? '✓ Valid E.164' : 'Invalid E.164'}
            </span>
          )}
        </label>
      )}

      <div className="relative flex items-stretch border-2 border-[#111113] bg-[#F8F7F4] focus-within:border-[#FF4D00] transition-colors">
        {/* Country Selector Button */}
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => !disabled && setIsOpen(!isOpen)}
            disabled={disabled}
            className="h-full px-3 py-2.5 bg-[#EAE8E2] border-r-2 border-[#111113] hover:bg-[#DDD9D0] flex items-center gap-2 cursor-pointer transition-colors disabled:opacity-50 select-none"
            aria-label="Select Country Code"
            title={`${currentCountry.name} (${currentCountry.dialCode})`}
          >
            <span className="text-lg leading-none select-none">{currentCountry.flag}</span>
            <span className="font-mono text-xs font-bold text-[#111113]">
              {currentCountry.dialCode}
            </span>
            <ChevronDown
              className={`w-3.5 h-3.5 text-[#111113]/70 transition-transform ${
                isOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {/* Country Selection Dropdown */}
          {isOpen && (
            <div className="absolute top-full left-0 mt-1 z-50 w-72 sm:w-80 bg-[#F8F7F4] border-2 border-[#111113] shadow-[4px_4px_0px_0px_#111113] max-h-80 flex flex-col">
              {/* Search Box */}
              <div className="p-2 border-b-2 border-[#111113] bg-white sticky top-0">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-[#111113]/50" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search country or code (e.g. +44, PK)..."
                    className="w-full font-mono text-xs pl-8 pr-3 py-1.5 border border-[#111113] bg-[#F8F7F4] text-[#111113] placeholder:text-[#111113]/40 focus:outline-hidden focus:border-[#FF4D00]"
                  />
                </div>
              </div>

              {/* Country List */}
              <div className="overflow-y-auto flex-1 divide-y divide-[#111113]/10">
                {filteredCountries.length === 0 ? (
                  <div className="p-4 text-center font-mono text-xs text-[#111113]/60">
                    No matching countries found
                  </div>
                ) : (
                  filteredCountries.map((c) => {
                    const isSelected = c.code === selectedCountry;
                    return (
                      <button
                        key={c.code}
                        type="button"
                        onClick={() => handleSelectCountry(c)}
                        className={`w-full px-3 py-2 text-left font-mono text-xs flex items-center justify-between hover:bg-[#FF4D00] hover:text-white transition-colors cursor-pointer group ${
                          isSelected ? 'bg-[#111113] text-[#F8F7F4]' : 'text-[#111113]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 truncate">
                          <span className="text-base leading-none select-none">{c.flag}</span>
                          <span className="truncate">{c.name}</span>
                          <span className="text-[10px] opacity-70 group-hover:opacity-100">
                            ({c.code})
                          </span>
                        </div>
                        <div className="flex items-center gap-2 pl-2 shrink-0">
                          <span className="font-bold">{c.dialCode}</span>
                          {isSelected && <Check className="w-3.5 h-3.5" />}
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          )}
        </div>

        {/* Raw E.164 Phone Number Input */}
        <div className="relative flex-1 flex items-center">
          <input
            id={id || name}
            name={name}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={16}
            disabled={disabled}
            value={localInput}
            onChange={handleInputChange}
            onBlur={handleInputBlur}
            placeholder={placeholder || `e.g. ${exampleE164}`}
            className="w-full font-mono text-xs px-3.5 py-2.5 bg-transparent text-[#111113] placeholder:text-[#111113]/40 focus:outline-hidden disabled:opacity-50"
          />
        </div>
      </div>

      {/* Validation / Field Error Message or E.164 Guidance */}
      {error ? (
        <p className="font-mono text-xs text-[#FF4D00] flex items-center gap-1.5 mt-1">
          <AlertCircle className="w-3 h-3 shrink-0" />
          <span>{error}</span>
        </p>
      ) : localInput.trim() && validationResult && !validationResult.isValid ? (
        <p className="font-mono text-[11px] text-[#FF4D00] flex items-center gap-1 mt-1">
          <AlertCircle className="w-3 h-3 shrink-0" />
          <span>{validationResult.error}</span>
        </p>
      ) : (
        <p className="font-mono text-[10px] text-[#111113]/55">
          Standard E.164 format only: +[country code][number], e.g. {exampleE164}
        </p>
      )}
    </div>
  );
}

