import {
  getCountries,
  getCountryCallingCode,
  parsePhoneNumberFromString,
  getExampleNumber,
  CountryCode,
  NumberType,
} from 'libphonenumber-js/max';
import mobileExamples from 'libphonenumber-js/examples.mobile.json';

export const E164_PHONE_REGEX = /^\+[1-9]\d{6,14}$/;

const ALLOWED_PERSONAL_LINE_TYPES = new Set<NumberType>([
  'MOBILE',
  'FIXED_LINE',
  'FIXED_LINE_OR_MOBILE',
  'VOIP',
  'PERSONAL_NUMBER',
]);

export interface CountryInfo {
  code: CountryCode;
  name: string;
  dialCode: string;
  flag: string;
}

export interface E164ValidationOptions {
  defaultCountry?: CountryCode;
  requireStrictE164Format?: boolean;
  allowTollFree?: boolean;
}

export interface E164ValidationResult {
  isValid: boolean;
  e164?: string;
  formatted?: string;
  country?: CountryCode;
  numberType?: NumberType;
  error?: string;
}

export function getCountryFlag(isoCode: string): string {
  if (!isoCode || isoCode.length !== 2) return '🌐';
  try {
    const codePoints = isoCode
      .toUpperCase()
      .split('')
      .map(char => 127397 + char.charCodeAt(0));
    return String.fromCodePoint(...codePoints);
  } catch {
    return '🌐';
  }
}

// Country names mapping for ISO alpha-2 codes
const COUNTRY_NAMES: Record<string, string> = {
  US: 'United States',
  GB: 'United Kingdom',
  CA: 'Canada',
  AU: 'Australia',
  DE: 'Germany',
  FR: 'France',
  PK: 'Pakistan',
  IN: 'India',
  AE: 'United Arab Emirates',
  SA: 'Saudi Arabia',
  SG: 'Singapore',
  NL: 'Netherlands',
  SE: 'Sweden',
  CH: 'Switzerland',
  IE: 'Ireland',
  NZ: 'New Zealand',
  ES: 'Spain',
  IT: 'Italy',
  JP: 'Japan',
  KR: 'South Korea',
  BR: 'Brazil',
  MX: 'Mexico',
  ZA: 'South Africa',
  NG: 'Nigeria',
  KE: 'Kenya',
  EG: 'Egypt',
  TR: 'Turkey',
  PL: 'Poland',
  BE: 'Belgium',
  AT: 'Austria',
  NO: 'Norway',
  DK: 'Denmark',
  FI: 'Finland',
  PT: 'Portugal',
  GR: 'Greece',
  CZ: 'Czech Republic',
  RO: 'Romania',
  HU: 'Hungary',
  IL: 'Israel',
  QA: 'Qatar',
  KW: 'Kuwait',
  OM: 'Oman',
  BH: 'Bahrain',
  PH: 'Philippines',
  MY: 'Malaysia',
  ID: 'Indonesia',
  VN: 'Vietnam',
  TH: 'Thailand',
  BD: 'Bangladesh',
  LK: 'Sri Lanka',
  NP: 'Nepal',
  AR: 'Argentina',
  CL: 'Chile',
  CO: 'Colombia',
  PE: 'Peru',
  UA: 'Ukraine',
  EE: 'Estonia',
  LV: 'Latvia',
  LT: 'Lithuania',
  IS: 'Iceland',
  LU: 'Luxembourg',
  CY: 'Cyprus',
  MT: 'Malta',
  GH: 'Ghana',
  UG: 'Uganda',
  RW: 'Rwanda',
  MA: 'Morocco',
  TN: 'Tunisia',
  JO: 'Jordan',
  LB: 'Lebanon',
};

// Build sorted list of supported countries
export const ALL_COUNTRIES: CountryInfo[] = (() => {
  const allCodes = getCountries();
  const list: CountryInfo[] = [];

  for (const code of allCodes) {
    try {
      const dialCode = `+${getCountryCallingCode(code)}`;
      const name = COUNTRY_NAMES[code] || code;
      list.push({
        code,
        name,
        dialCode,
        flag: getCountryFlag(code),
      });
    } catch {
      // Ignore unsupported codes
    }
  }

  // Priority countries on top, rest alphabetical
  const priorityCodes = ['US', 'GB', 'CA', 'AU', 'DE', 'FR', 'PK', 'IN', 'AE', 'SA', 'SG'];
  return list.sort((a, b) => {
    const aPri = priorityCodes.indexOf(a.code);
    const bPri = priorityCodes.indexOf(b.code);
    if (aPri !== -1 && bPri !== -1) return aPri - bPri;
    if (aPri !== -1) return -1;
    if (bPri !== -1) return 1;
    return a.name.localeCompare(b.name);
  });
})();

/**
 * Returns a real valid E.164 mobile example number for a country code.
 */
export function getCountryExampleE164(countryCode: CountryCode = 'US'): string {
  try {
    const example = getExampleNumber(countryCode, mobileExamples as any);
    if (example?.number && E164_PHONE_REGEX.test(example.number)) {
      return example.number;
    }
    return `+${getCountryCallingCode(countryCode)}3001234567`;
  } catch {
    return '+12015550123';
  }
}

/**
 * Validate phone number against ITU-T E.164 and full Google libphonenumber (max) carrier/numbering-plan metadata.
 */
export function validateE164Phone(
  phoneNumber: string,
  options: E164ValidationOptions = {}
): E164ValidationResult {
  const {
    defaultCountry = 'US',
    requireStrictE164Format = false,
    allowTollFree = false,
  } = options;

  const trimmed = (phoneNumber || '').trim();
  if (!trimmed) {
    return {
      isValid: false,
      error: 'Phone number is required in E.164 format (e.g. +12015550123)',
    };
  }

  // Reject 00 international exit codes (must use E.164 "+" prefix)
  if (/^00\d+/.test(trimmed)) {
    return {
      isValid: false,
      error: `Use standard E.164 format starting with "+" instead of "00" (e.g. ${getCountryExampleE164(defaultCountry)})`,
    };
  }

  if (requireStrictE164Format) {
    if (!trimmed.startsWith('+')) {
      return {
        isValid: false,
        error: `Phone number must use E.164 format starting with "+" (e.g. ${getCountryExampleE164(defaultCountry)})`,
      };
    }
    if (!/^\+\d+$/.test(trimmed)) {
      return {
        isValid: false,
        error: 'E.164 phone numbers may only contain "+" followed by digits (no spaces, dashes, letters, or extensions)',
      };
    }
    if (!E164_PHONE_REGEX.test(trimmed)) {
      return {
        isValid: false,
        error: 'Invalid E.164 format: must start with "+" followed by a valid country code and 7–15 total digits',
      };
    }
  } else {
    // Interactive UI guard: reject letters, extensions (ext/x/;), URIs, and invalid punctuation immediately
    if (!/^\+?[\d\s\-()]+$/.test(trimmed)) {
      return {
        isValid: false,
        error: 'Only "+" and digits 0–9 are permitted in an E.164 phone number (no letters or extensions)',
      };
    }
  }

  const compact = trimmed.replace(/[\s\-()]/g, '');
  if (compact.startsWith('+') && !E164_PHONE_REGEX.test(compact)) {
    return {
      isValid: false,
      error: `Enter a complete E.164 number with country code and digits (e.g. ${getCountryExampleE164(defaultCountry)})`,
    };
  }

  try {
    const parsed = compact.startsWith('+')
      ? parsePhoneNumberFromString(compact)
      : parsePhoneNumberFromString(compact, defaultCountry);

    if (!parsed || parsed.ext) {
      return {
        isValid: false,
        error: `Invalid international phone number. Use E.164 format (e.g. ${getCountryExampleE164(defaultCountry)})`,
      };
    }

    const detectedCountry = parsed.country || defaultCountry;
    const example = getCountryExampleE164(detectedCountry);

    // Reject trunk prefix '0' mistakenly included right after '+' + country code (e.g. +9203001234567),
    // while preserving countries where '0' is mandatory in E.164 (e.g. Italy +390612345678).
    if (compact.startsWith('+') && parsed.number !== compact) {
      return {
        isValid: false,
        error: `Invalid E.164 number: omit any leading trunk "0" after the country code (e.g. ${example})`,
      };
    }

    if (!parsed.isPossible() || !parsed.isValid() || !E164_PHONE_REGEX.test(parsed.number)) {
      const callingCode = parsed.countryCallingCode || getCountryCallingCode(detectedCountry);
      return {
        isValid: false,
        error: `Not a valid active phone number for +${callingCode} (${detectedCountry}). Example: ${example}`,
      };
    }

    const numberType = parsed.getType();
    const isAllowedType =
      numberType !== undefined &&
      (ALLOWED_PERSONAL_LINE_TYPES.has(numberType) ||
        (allowTollFree && numberType === 'TOLL_FREE'));

    if (!isAllowedType) {
      return {
        isValid: false,
        error: 'Please enter a valid personal mobile or landline E.164 number (service, toll-free, or premium numbers are not accepted)',
      };
    }

    return {
      isValid: true,
      e164: parsed.number,
      formatted: parsed.formatInternational(),
      country: parsed.country,
      numberType,
    };
  } catch {
    return {
      isValid: false,
      error: `Invalid E.164 phone format. Example: ${getCountryExampleE164(defaultCountry)}`,
    };
  }
}

/**
 * Interactive UI validation helper (accepts national digits with selected country or +prefixed E.164, resolves canonical E.164).
 */
export function validateInternationalPhone(
  phoneNumber: string,
  defaultCountry: CountryCode = 'US',
  allowTollFree = false
): E164ValidationResult {
  return validateE164Phone(phoneNumber, {
    defaultCountry,
    requireStrictE164Format: false,
    allowTollFree,
  });
}

/**
 * Strict schema & API validation helper requiring canonical ITU-T E.164 format (+[1-9]\d{6,14})
 * and valid numbering-plan digits via libphonenumber-js/max.
 */
export function validateStrictE164Phone(
  phoneNumber: string,
  options: { allowTollFree?: boolean } = {}
): E164ValidationResult {
  return validateE164Phone(phoneNumber, {
    requireStrictE164Format: true,
    allowTollFree: options.allowTollFree ?? false,
  });
}

