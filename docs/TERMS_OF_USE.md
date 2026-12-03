# TalentPulse Direct — Commercial Terms of Use

**Effective Date:** November 3, 2026  
**Last Revised:** November 25, 2026  
**Document Status:** Legally Binding Commercial Agreement  

---

## 1. Acceptance of Terms & Agreement Overview

These Commercial Terms of Use ("Terms", "Agreement") constitute a legally binding agreement between **TalentPulse Global Technologies Inc.** ("TalentPulse", "we", "us", or "our"), operated in partnership with **Phaedra Solutions**, and you, whether personally or on behalf of an entity ("User", "you", "Candidate", or "Client").

By accessing or using the TalentPulse platform at `talentpulse.dev` ("Platform"), submitting a candidate application (`/apply`), submitting an enterprise hire request (`/hire`), updating a candidate profile (`/candidate/update`), or accessing administrative dashboards, you expressly acknowledge that you have read, understood, and agree to be bound by all of these Terms.

**IF YOU DO NOT AGREE WITH ALL OF THESE TERMS, YOU ARE EXPRESSLY PROHIBITED FROM USING THE PLATFORM AND YOU MUST DISCONTINUE USE IMMEDIATELY.**

---

## 2. Platform Operating Model & Core Standards

TalentPulse Direct is an elite recruitment and contractual staffing platform connecting forward-thinking enterprises with pre-screened, top 1% software engineers, Forward Deployed Engineers (FDEs), and AI developers.

### 2.1 Contractual Placement Exclusivity
*   **Contractual Staffing Model:** All talent engagements arranged through the Platform are structured exclusively on a contractual, project-based, or time-and-materials basis.
*   **Zero Permanent Placement Fees:** Unlike traditional recruitment agencies that levy hefty upfront placement commissions (typically 20%–30% of first-year base salary), TalentPulse charges no permanent placement fees for our standard contractual engagements.

### 2.2 Timezone Working Overlap Guarantee
*   **Minimum 4-Hour Daily Overlap:** Candidates accepted into the TalentPulse talent pool explicitly agree and guarantee a minimum of **four (4) to six (6) hours** of synchronized working overlap with client business hours (US Eastern, US Pacific, European CET, or Australian AEST).

### 2.3 Two-Week Risk-Free Trial Period
*   Every new candidate placement comes with a **two-week (14 calendar day) risk-free trial period**.
*   If a Client is dissatisfied with candidate technical execution, velocity, or cultural fit within the trial window, the Client may terminate the engagement immediately with zero penalty. In such cases, TalentPulse will not charge for the trial hours and will immediately provide replacement candidate matches within 48 hours.

---

## 3. Terms Governing Candidates & Applicants

By applying to or maintaining an active profile on the Platform, Candidates represent, warrant, and covenant:

### 3.1 Truthful & Accurate Representation & Artifacts
*   All information provided in your application (`/apply`) or profile updates (`/candidate/update`)—including technical stack experience, portfolio links, GitHub repositories, written pitch, and uploaded resume files (`.pdf`, `.doc`, `.docx` up to 10 MB)—must be truthful, accurate, current, and free of malware.
*   Misrepresenting skills, presenting third-party code as your own, or falsifying credentials constitutes grounds for immediate disqualification or archival (`Rejected / Archived`) from our global talent roster.

### 3.2 Single-Profile Integrity & OTP Self-Service
*   Candidates may maintain only one active profile per email address or international phone number. Returning candidates are prevented from submitting duplicate applications on `/apply` and must update availability, timezone overlap, and replacement resumes exclusively via the Email OTP-verified `/candidate/update` portal.
*   Candidates agree to participate in technical vetting, artifact/pitch review, and spoken English communication assessments (`C2` / `C1` / `B2`). Voluntary video pitches (Loom / YouTube / Vimeo / Drive) must adhere to professional workplace decorum.

### 3.3 Independent Contractor Status
*   Candidates acknowledge and agree that enrollment in the TalentPulse talent pool does not create an employer-employee, agency, joint venture, or partnership relationship with TalentPulse.
*   Candidates operate as independent professionals responsible for their own tax filings, statutory withholdings, health insurance, and local labor registrations.

### 3.4 Non-Disclosure & Client Confidentiality
*   During interviews and client engagements, Candidates will receive proprietary source code, trade secrets, roadmaps, and business plans ("Client Confidential Information").
*   Candidates strictly agree never to disclose, reverse engineer, or commercially exploit Client Confidential Information, surviving the termination of any engagement indefinitely.

---

## 4. Terms Governing Clients & Enterprise Partners

By submitting a hire request (`/hire`) or engaging talent through TalentPulse, Clients represent, warrant, and covenant:

### 4.1 Accurate Project Scopes & Budgeting
*   Clients agree to submit genuine business contact information, expected hourly/monthly budget ranges, target start timelines, and plain-text technical scopes (free of HTML/script markup or automated spam submissions) so coordinators can respond offline within 24–48 business hours.

### 4.2 Rates, Invoicing & Commercial Compensation
*   Clients agree to pay the mutually agreed-upon hourly or monthly rate for active candidate engagements.
*   Invoices are issued bi-weekly or monthly in United States Dollars (USD) and are due upon receipt or within net-15 days as established in the definitive Statement of Work (SOW).
*   Late payments accrue interest at the rate of 1.5% per month or the maximum rate permitted by law.

### 4.3 Strict 12-Month Non-Circumvention Obligation
To protect the integrity of the TalentPulse talent matching investment:
*   **Non-Circumvention Window:** Clients covenant that for a period of **twelve (12) consecutive months** following the introduction of any candidate by TalentPulse, the Client (including its affiliates, subsidiaries, and successors) **shall not directly or indirectly hire, contract with, solicit, or engage** that candidate outside of the TalentPulse platform without our prior written consent.
*   **Liquidated Damages:** If a Client breaches this Non-Circumvention obligation and directly contracts with an introduced candidate, the Client agrees to pay TalentPulse an agreed liquidated damage conversion fee equal to **thirty percent (30%)** of the candidate's first-year annualized compensation or **$35,000 USD** (whichever is greater), representing reasonable compensation for talent sourcing, screening, and platform matching investments.

---

## 5. Intellectual Property & Work Product Ownership

### 5.1 Platform Intellectual Property
*   The TalentPulse platform, website, user interface design, editorial brutalist design system, databases, APIs, algorithms, source code, logos, trademarks, and documentation are the exclusive property of TalentPulse Global Technologies Inc. and Phaedra Solutions.
*   Nothing in these Terms grants any license or right to duplicate, frame, mirror, or reverse engineer any element of the Platform.

### 5.2 Client Ownership of Work Product
*   **100% Client Assignment:** All custom software, source code, pull requests, architectures, algorithms, documentation, and technical deliverables authored or produced by a candidate specifically for a Client during paid contractual hours ("Work Product") belong **one hundred percent (100%) exclusively to the Client** upon receipt of corresponding payment.
*   Candidates irrevocably assign and transfer all worldwide right, title, and intellectual property interest in such Work Product to the Client upon payment.

---

## 6. Prohibited Activities & Platform Misuse

You may not access or use the Platform for any purpose other than that for which we make it available. Prohibited activities include:
1.  **System Probing & Scraping:** Systematically querying or attempting to enumerate candidate records, duplicate-check endpoints (`/api/candidates/check-exists`), or OTP verification endpoints via automated bots, scrapers, or crawlers.
2.  **Security Tampering:** Attempting to bypass, disable, or interfere with security features, PBKDF2 authentication mechanisms, Email OTP JWT checks, PostgreSQL RLS policies, or role-based permission gates.
3.  **Credential Sharing:** Sharing administrative session tokens or invite links with unauthorized third parties.
4.  **Malicious Code & Markup Injection:** Uploading resumes or files infected with viruses, trojans, or malicious macros, or injecting HTML/script tags or automated gibberish into intake forms.
5.  **Defamation & Harassment:** Submitting offensive, defamatory, racist, or abusive content in pitches, hire requests, or notes.

---

## 7. Disclaimer of Warranties

THE PLATFORM AND SERVICES ARE PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS. TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, TALENTPULSE EXPRESSLY DISCLAIMS ALL WARRANTIES OF ANY KIND, WHETHER EXPRESS, IMPLIED, STATUTORY, OR OTHERWISE, INCLUDING BUT NOT LIMITED TO THE IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, AND NON-INFRINGEMENT.

TALENTPULSE MAKES NO WARRANTY THAT: (I) THE PLATFORM WILL MEET YOUR SPECIFIC HIRING OR EMPLOYMENT REQUIREMENTS; (II) THE PLATFORM WILL OPERATE UNINTERRUPTED, SECURE, OR ERROR-FREE; OR (III) ANY CANDIDATE PLACEMENT WILL RESULT IN SPECIFIC COMMERCIAL OR REVENUE OUTCOMES FOR YOUR BUSINESS.

---

## 8. Limitation of Liability

IN NO EVENT SHALL TALENTPULSE, PHAEDRA SOLUTIONS, THEIR DIRECTORS, OFFICERS, EMPLOYEES, AFFILIATES, OR AGENTS BE LIABLE TO YOU OR ANY THIRD PARTY FOR ANY INDIRECT, CONSEQUENTIAL, EXEMPLARY, INCIDENTAL, SPECIAL, OR PUNITIVE DAMAGES, INCLUDING LOST PROFIT, LOST REVENUE, LOSS OF DATA, WORK STOPPAGE, OR BUSINESS INTERRUPTION ARISING FROM YOUR USE OF THE PLATFORM OR ENGAGEMENT OF TALENT, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.

NOTWITHSTANDING ANYTHING TO THE CONTRARY CONTAINED HEREIN, OUR TOTAL AGGREGATE LIABILITY TO YOU FOR ANY CAUSE WHATSOEVER AND REGARDLESS OF THE FORM OF THE ACTION, WILL AT ALL TIMES BE LIMITED TO THE AMOUNT PAID, IF ANY, BY YOU TO TALENTPULSE DURING THE SIX (6) MONTH PERIOD PRIOR TO ANY CAUSE OF ACTION ARISING, OR $1,000 USD (WHICHEVER IS GREATER).

---

## 9. Indemnification

You agree to defend, indemnify, and hold harmless TalentPulse, Phaedra Solutions, and our respective officers, directors, employees, and agents from and against any claims, liabilities, damages, losses, and expenses (including reasonable attorney's fees) arising out of or in any way connected with: (a) your breach of these Terms; (b) your violation of applicable laws or third-party rights (including intellectual property or privacy rights); (c) the accuracy of any candidate profile or hire request data submitted by you; or (d) any dispute between a Client and Candidate regarding contract deliverables, work hours, or independent contractor classification.

---

## 10. Governing Law, Jurisdiction & Dispute Resolution

### 10.1 Governing Law
These Terms and your use of the Platform are governed by and construed in accordance with the laws of the State of Delaware, United States, without regard to its conflict of law principles.

### 10.2 Informal Resolution
Before initiating formal legal proceedings, parties agree to attempt in good faith to resolve any dispute through informal executive negotiations for a period of at least thirty (30) days by contacting `legal@talentpulse.dev`.

### 10.3 Binding Arbitration
Any dispute, controversy, or claim arising out of or relating to these Terms that cannot be resolved informally shall be settled by binding arbitration administered by the American Arbitration Association (AAA) under its Commercial Arbitration Rules. Arbitration proceedings shall take place remotely or in Wilmington, Delaware, in the English language before a single arbitrator.

---

## 11. Miscellaneous Legal Provisions

*   **Entire Agreement:** These Terms, together with our Privacy Policy and any executed Statement of Work (SOW), constitute the entire agreement between you and TalentPulse.
*   **Severability:** If any provision of these Terms is deemed unlawful, void, or unenforceable, that provision shall be deemed severable and shall not affect the validity and enforceability of remaining provisions.
*   **No Waiver:** Failure by TalentPulse to enforce any right or provision of these Terms shall not operate as a waiver of such right or provision.
*   **Assignment:** You may not assign or delegate your rights under these Terms without our prior written consent. TalentPulse may freely assign these Terms in connection with a corporate merger, acquisition, or sale of assets.

---

## 12. Contact Information

For legal inquiries, contract clarifications, or commercial notices regarding these Terms, contact our legal department:
*   **Legal Department Email:** `legal@talentpulse.dev`
*   **General Administrative Email:** `admin@talentpulse.com`
*   **Platform Operator:** TalentPulse Global Technologies Inc. in partnership with Phaedra Solutions
