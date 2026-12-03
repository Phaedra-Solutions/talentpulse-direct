# TalentPulse Direct — Global Privacy Policy

**Effective Date:** November 3, 2026  
**Last Revised:** November 25, 2026  
**Applicability:** Global (European Union GDPR, United Kingdom GDPR, California CCPA/CPRA, Canada PIPEDA, and International Privacy Frameworks)

---

## 1. Introduction & Data Controller Identity

**TalentPulse Global Technologies Inc.** ("TalentPulse", "we", "us", or "our"), operated in partnership with Phaedra Solutions, provides a specialized contractual talent intelligence and engineering staffing platform ("Platform" or "Services"). 

We respect your privacy and are committed to protecting personal data. This Privacy Policy outlines our transparent practices regarding the collection, processing, storage, disclosure, and protection of personal information when you visit our website (`talentpulse.dev`), apply as a candidate (`/apply`), submit a client hire request (`/hire`), update your candidate profile (`/candidate/update`), or interact with our administrative portals.

### 1.1 Data Controller & Contact Information
*   **Data Controller:** TalentPulse Global Technologies Inc.
*   **Operating Address:** Global Operations & Remote Infrastructure
*   **Privacy & Data Protection Contact:** `privacy@talentpulse.dev`
*   **General Administrative & Legal Contact:** `admin@talentpulse.com`
*   **Parent Organization:** Phaedra Solutions (`https://www.phaedrasolutions.com`)

---

## 2. Scope & Categories of Individuals Covered

This Policy applies to all individuals interacting with TalentPulse:
1.  **Candidates / Talent Applicants:** Software engineers, architects, AI developers, and technical leaders submitting profiles, resumes, and portfolios (`/apply`), or managing their own profiles (`/candidate/update`).
2.  **Clients / Enterprise Partners:** Business leaders, engineering directors, founders, and talent procurement teams seeking contractual engineering capacity (`/hire`).
3.  **Website Visitors & Anonymous Users:** Individuals browsing engineering specialization tracks (`/`, `/roles/[slug]`) and legal documentation.
4.  **Authorized Personnel:** Administrators, sales executives, and HR executives utilizing authenticated administrative dashboards.

---

## 3. Categories of Personal Data We Collect

### 3.1 Candidate Profile & Recruitment Data
When you apply to join the TalentPulse candidate pool (`/apply`) or update your profile (`/candidate/update`), we collect:
*   **Identity & Contact Data:** Full legal/professional name, email address, and international telephone number (parsed with country calling code via `libphonenumber-js`).
*   **Professional & Technical Credentials:** Primary engineering specialization track, core and custom technology stack tags, LinkedIn profile URL, GitHub profile URL, personal portfolio URL, English communication proficiency (`C2`/`C1`/`B2`), and uploaded resume files (`.pdf`, `.doc`, `.docx` up to 10 MB stored privately in DigitalOcean Spaces).
*   **Work Preferences & Availability Logistics:** Acceptable work modes (`remote`, `hybrid`, `onsite`), availability status (`available_now`, `available_soon`, `part_time_only`, `busy`), available-from start date, home timezone, target client regions (`USA`, `Europe`, `Asia`, `APAC`), and committed daily overlap hours (`2–12` hrs/day). Candidate compensation expectations are handled offline and are not collected on public intake forms.
*   **Pitch & Media Submissions:** Written technical pitch and voluntary video pitch URLs (Loom, YouTube, Vimeo, or Google Drive).
*   **Recruiter Assessments & Consent Trails:** Internal evaluation notes, pipeline stage statuses (`new`, `vetted`, `interviewing`, `assigned`, `on_hold`, `rejected`), and affirmative legal/contractual consent records (`contractual_agreement_accepted`, `terms_accepted`, `privacy_accepted`, `consent_timestamp`).

### 3.2 Client & Business Procurement Data
When you submit an enterprise hire request (`/hire`), we collect:
*   **Client Contact Information:** Contact person full name, corporate email address, direct international phone number, and operating country.
*   **Enterprise Information:** Business / company name.
*   **Staffing & Project Specifications:** Selected engineering role track, expected hourly/monthly budget band, target start timeline, optional contract scope & technical requirements, and affirmative legal consent timestamps.
*   **Negotiation & Outreach History:** Internal recruiter offline call notes, lead status (`new`, `contacted`, `negotiating`, `contract_signed`, `closed`), and coordination records.

### 3.3 Technical, Authentication & Analytics Data
When you browse or authenticate with our platform, we process:
*   **Device & Connection Information:** IP address, browser type and version, operating system, and referring URLs.
*   **Authentication Data:** HTTP-only `admin_session` HMAC-SHA256 cookies, salted PBKDF2-SHA512 password hashes (for admin accounts), and short-lived Supabase Auth Email OTP JWTs (`Authorization: Bearer <token>`) for candidate self-service.
*   **Analytics Telemetry:** Aggregated usage analytics (Google Tag Manager / GA4) when enabled in platform settings.

---

## 4. Legal Bases for Data Processing (GDPR & UK GDPR)

Under Article 6 of the General Data Protection Regulation (EU) 2016/679 and UK Data Protection Act 2018, TalentPulse processes personal data only where a valid legal basis exists:

| Processing Activity | Personal Data Involved | Legal Basis under GDPR Art. 6 |
| :--- | :--- | :--- |
| **Evaluating Candidate Applications** | Name, resume, skills, pitch, contact details | **Consent (Art. 6(1)(a))** & **Contractual Pre-steps (Art. 6(1)(b))** |
| **Matching Talent with Client Hire Requests** | Candidate skills, availability, overlap hours, portfolio | **Legitimate Interests (Art. 6(1)(f))** & **Contractual Performance (Art. 6(1)(b))** |
| **Candidate Self-Service Updates (OTP)** | Availability, timezone overlap, pitch, replacement resume | **Contractual Performance (Art. 6(1)(b))** |
| **Processing Client Inquiries & Billing** | Corporate contact name, email, company, budget, scope | **Contractual Performance (Art. 6(1)(b))** |
| **Platform Security & Duplicate Guard** | IP address, OTP/HMAC tokens, email & international phone hashes/checks | **Legitimate Interests (Art. 6(1)(f))** & **Legal Obligations (Art. 6(1)(c))** |
| **Web Analytics & Performance Optimization** | Anonymized telemetry, aggregated visits | **Consent (Art. 6(1)(a))** |

---

## 5. California Consumer Privacy Act (CCPA / CPRA) Disclosures

This section applies exclusively to California residents under the California Consumer Privacy Act of 2018 as amended by the California Privacy Rights Act of 2020.

### 5.1 Categories of Personal Information Collected (Cal. Civ. Code § 1798.140)
*   **Identifiers:** Name, email address, international telephone number, IP address.
*   **Customer Records Information:** Professional portfolio links, resumes, availability schedules.
*   **Professional / Employment Information:** Engineering tracks, technology stack skills, English proficiency, recruiter evaluation notes.
*   **Internet or Other Electronic Network Activity:** Browsing history on `talentpulse.dev`, interaction logs.
*   **Sensory / Audio-Visual Data:** Voluntary video pitch submissions (Loom/YouTube/Vimeo/Drive links).

### 5.2 We Do NOT Sell or Share Personal Information
TalentPulse Direct **does not sell** your personal information for monetary consideration, and **does not share** your personal information for cross-context behavioral advertising. We do not sell or share the personal information of minors under 16 years of age.

### 5.3 Your California Privacy Rights
California residents have the following enforceable rights:
*   **Right to Know & Access:** You may request details on the categories and specific pieces of personal information collected about you over the preceding 12 months.
*   **Right to Delete:** You may request deletion of personal information we have collected from you, subject to legal exceptions (such as tax compliance or active contractual obligations).
*   **Right to Correct:** You may request correction of inaccurate personal information maintained in your profile.
*   **Right to Non-Discrimination:** We will never deny services, charge different rates, or degrade quality if you exercise your statutory privacy rights.
*   **Right to Limit Use of Sensitive Personal Information:** We strictly limit processing of sensitive personal information to that necessary to deliver the recruitment services requested.

To exercise your California privacy rights, email `privacy@talentpulse.dev` with the subject line *"California Privacy Request"*.

---

## 6. Canadian Privacy Compliance (PIPEDA)

In accordance with the **Personal Information Protection and Electronic Documents Act (PIPEDA)**, TalentPulse adheres to the 10 Fair Information Principles:
1.  **Accountability:** We have designated privacy officers responsible for platform compliance.
2.  **Identifying Purposes:** Purposes for data collection are stated prior to or at the moment of intake.
3.  **Consent:** We obtain affirmative, separate consent for processing personal data at intake.
4.  **Limiting Collection:** We collect only information strictly necessary for engineering staffing.
5.  **Limiting Use, Disclosure & Retention:** Data is retained only as long as necessary to fulfill staffing objectives.
6.  **Accuracy:** Candidates may review and modify their profile details in real time at `/candidate/update`.
7.  **Safeguards:** Enterprise encryption safeguards data against loss, theft, and unauthorized access.
8.  **Openness:** Our privacy policies are permanently available in plain language.
9.  **Individual Access:** Individuals may request full copies of their records upon identity verification.
10. **Challenging Compliance:** Inquiries or complaints may be directed to our Privacy Officer at `privacy@talentpulse.dev`.

---

## 7. Confidential Candidate Roster, Zero-PII Checks & Private Resume Vault

To protect candidate confidentiality:
*   **No Public Candidate Directory (`/` & `/api/candidates`):** Public visitors see only engineering specialization tracks (`/roles/[slug]`), approved tooling specs, and FAQs. Unauthenticated requests to list candidate directories (`GET /api/candidates` without a specific `?email=`) return **`403 Forbidden`**.
*   **Pre-OTP Redaction & JWT-Gated Self-Service (`/candidate/update`):** Unverified `?email=` lookups strip phone numbers, resume paths/filenames, and internal recruiter notes server-side. Complete own contact details and resume metadata are unlocked only after verifying ownership via Supabase Email OTP (`Authorization: Bearer <token>`), while internal recruiter notes remain hidden from candidates.
*   **Zero-PII Duplicate Guard (`POST /api/candidates/check-exists`):** Prevents duplicate applications by normalized email or international country-code-aware phone match while returning only `{ exists, matchedBy }` and never exposing stored PII.
*   **Private Resume Proxy (`/api/candidates/resume`):** Resumes stored with private ACL in DigitalOcean Spaces are streamed exclusively to authorized administrators or verified candidate owners with `Cache-Control: private, no-store`.
*   **Client Presentations:** Candidate contact details are shared with prospective clients only following vetting and commercial engagement steps.

---

## 8. International Data Transfers

TalentPulse operates distributed cloud infrastructure across secure data centers (including Supabase PostgreSQL and DigitalOcean Spaces). If you access our platform from the European Economic Area (EEA), United Kingdom, or Canada, your personal information may be transferred to and processed in countries outside your jurisdiction.

To ensure lawful cross-border transfers, we implement:
*   **Standard Contractual Clauses (SCCs):** European Commission approved SCCs with our cloud infrastructure providers and database vendors.
*   **Data Protection Agreements (DPAs):** Enforceable DPAs governing data confidentiality and technical encryption with all sub-processors.
*   **Technical Safeguards:** End-to-end TLS 1.3 transport encryption and at-rest encryption across databases and private object buckets.

---

## 9. Data Retention & Erasure Schedule

We retain personal information only for as long as necessary to fulfill the purposes outlined in this Policy:
*   **Candidate Applications:** Retained for the duration of the candidate's active enrollment in our talent pool. Profiles marked `Rejected / Archived` are excluded from active recruiting queues and retained solely for compliance/deduplication intervals prior to scheduled purge. Profiles inactive for 24 consecutive months are scheduled for archival or erasure.
*   **Replacement Resumes:** Uploading a replacement resume in `/candidate/update` automatically deletes the prior resume object from DigitalOcean Spaces immediately after the new upload succeeds.
*   **Client Hire Requests:** Closed/archived inquiries are excluded from default sales views and retained for up to 3 years to maintain commercial records and compliance trails.
*   **Administrator & Audit Logs:** Stored for 12 months for forensic and cybersecurity compliance, after which they are permanently purged.
*   **Right to Erasure Requests:** When an applicant requests deletion, their profile, internal notes, and stored resume objects are permanently deleted within 30 days.

---

## 10. Information Security & Technical Measures

TalentPulse employs multi-layer security controls:
1.  **Cryptographic Password Security:** Administrator credentials are salted with 16 cryptographically random bytes and hashed using PBKDF2 with SHA-512 over 100,000 iterations. Plaintext passwords are never logged or stored.
2.  **Session Security:** Admin sessions use HMAC-SHA256 signatures stored in HTTP-Only, SameSite=None, Secure cookies with 24-hour expiration; candidate self-service mutations require verified Supabase Email OTP Bearer JWTs.
3.  **Private Object Storage & Proxy:** Resumes reside in private DigitalOcean Spaces buckets (`ACL: private`) with strict server-side credential enforcement (`DO_SPACES_NOT_CONFIGURED`) and non-cached proxy streaming.
4.  **Database Row-Level Security (RLS) & Input Validation:** Supabase PostgreSQL tables enforce RLS policies paired with role-scoped API handlers and Zod input validation rejecting HTML/script tags.

---

## 11. Your Data Subject Rights (DSR) & How to Exercise Them

Under applicable global data protection laws, you possess the following rights:
*   **Access & Portability:** Request a copy of your personal data in a structured, commonly used machine-readable format (`.json` or `.csv`).
*   **Rectification:** Correct inaccurate or incomplete profile records.
*   **Erasure ("Right to be Forgotten"):** Request permanent deletion of your profile and submitted media.
*   **Restriction of Processing:** Request temporary suspension of candidate profile matching.
*   **Objection to Processing:** Object to processing based on legitimate business interests.
*   **Withdrawal of Consent:** Withdraw consent at any time without affecting the lawfulness of processing prior to withdrawal.

### Submitting a Request
To exercise any privacy right, contact our Data Protection Team:
*   **Email:** `privacy@talentpulse.dev`
*   **Subject Line:** `Privacy Data Subject Request — [Your Full Name]`
*   **Verification:** To protect your security, we will verify your identity via email confirmation before processing substantive requests. We respond to all verified requests within **30 calendar days** at no cost.

---

## 12. Changes to This Privacy Policy

We may update this Privacy Policy periodically to reflect technological changes, new platform capabilities, or legal requirements. When updates are published, the "Last Revised" date at the top of this document will be revised. Significant modifications will be highlighted via a prominent banner on the website or via direct email communication.

---

## 13. Regulatory Authorities & Inquiries

If you believe our processing of your personal information infringes applicable data protection law, you have the right to lodge a complaint with your local supervisory authority:
*   **EU Residents:** Find your national Data Protection Authority via the [European Data Protection Board (EDPB)](https://edpb.europa.eu/about-edpb/about-edpb/members_en).
*   **UK Residents:** Contact the [Information Commissioner’s Office (ICO)](https://ico.org.uk/).
*   **California Residents:** Contact the [California Privacy Protection Agency (CPPA)](https://cppa.ca.gov/).
*   **Canadian Residents:** Contact the [Office of the Privacy Commissioner of Canada (OPC)](https://www.priv.gc.ca/).
