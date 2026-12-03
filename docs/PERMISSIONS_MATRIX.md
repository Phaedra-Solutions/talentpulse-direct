# TalentPulse Direct — Role-Based Permissions & Access Control Matrix

**Version:** 1.7.0  
**Effective Date:** November 2026  
**Document Status:** Security & Authorization Standard  

---

## 1. Role Taxonomy & Clearance Levels

TalentPulse Direct enforces Role-Based Access Control (RBAC) across frontend pages, UI controls, Next.js API route handlers (`lib/auth/permissions.ts` & `lib/auth/server-auth.ts`), and Supabase Row-Level Security (RLS). Administrator requests are verified via HMAC-SHA256 signed `admin_session` cookies, `Authorization: Bearer <token>`, `x-admin-token`, or scoped query tokens where supported.

Legacy role aliases (`admin` → `super_admin`; `recruiter` / `hr_lead` → pipeline/export access) are supported in permission helpers for backward compatibility.

| Role Identifier | Role Display Title | Clearance Level | Primary Responsibilities & Scope |
| :--- | :--- | :---: | :--- |
| `anonymous` | **Anonymous / Public User** | **Tier 0** | Website visitors, prospective clients, and applicants. Can browse engineering specialization tracks and FAQs (`/` and `/roles/[slug]`), submit candidate applications (`/apply`), and submit client hire requests (`/hire`). Forbidden from listing candidate directories (`403`). |
| `candidate` | **Candidate User** | **Tier 1** | Verified profile owners authenticating via OTP on `/candidate/update`. May update their own availability, timezone overlap, portfolio links, and resume object. Forbidden from accessing admin dashboards or other candidates' records. |
| `sales_executive` | **Sales Executive** | **Tier 2** | Account managers and client-facing recruiters. Authorized for the candidate pipeline (`/admin/dashboard`) and customer hire requests (`/admin/hire-requests`). **Forbidden** from bulk candidate exports (`.xlsx`/`.csv`), roles/tech administration (`/admin/roles`), admin user management (`/admin/users`), and SEO settings (`/admin/seo`). |
| `hr_executive` | **HR Executive** | **Tier 2** | Technical recruiters and talent acquisition leads. Authorized for the candidate pipeline (`/admin/dashboard`), bulk candidate exports (`.xlsx`/`.csv`), and engineering tracks/technology moderation (`/admin/roles`). **Forbidden** from client hire requests (`/admin/hire-requests`), admin user management (`/admin/users`), and SEO settings (`/admin/seo`). |
| `super_admin` | **Super Admin** | **Tier 3** | Platform owners and system administrators. Full authority across all pipelines, hire requests (including deletion/CSV export), roles/tech taxonomy, user provisioning & invite tokens (`/admin/users`), and SEO settings (`/admin/seo`). |

---

## 2. Page & Route Access Matrix

| Route Path | Description | Anonymous | Candidate | Sales Exec | HR Exec | Super Admin |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| `/` | Landing Page & Engineering Tracks Overview | ✅ **Allowed** | ✅ **Allowed** | ✅ **Allowed** | ✅ **Allowed** | ✅ **Allowed** |
| `/roles/[slug]` | Engineering Track Showcase Page | ✅ **Allowed** | ✅ **Allowed** | ✅ **Allowed** | ✅ **Allowed** | ✅ **Allowed** |
| `/apply` | Candidate Application Portal | ✅ **Allowed** | ✅ **Allowed** | ✅ **Allowed** | ✅ **Allowed** | ✅ **Allowed** |
| `/hire` | Client Hire Request Form | ✅ **Allowed** | ✅ **Allowed** | ✅ **Allowed** | ✅ **Allowed** | ✅ **Allowed** |
| `/candidate/update` | Candidate Self-Service Portal | 🔒 *OTP Gated* | ✅ **Allowed** *(Own Record)* | ⛔ *OTP Gated* | ⛔ *OTP Gated* | ⛔ *OTP Gated* |
| `/privacy` | Global Privacy Policy | ✅ **Allowed** | ✅ **Allowed** | ✅ **Allowed** | ✅ **Allowed** | ✅ **Allowed** |
| `/terms` | Commercial Terms of Use | ✅ **Allowed** | ✅ **Allowed** | ✅ **Allowed** | ✅ **Allowed** | ✅ **Allowed** |
| `/admin/login` | Administrator Authentication Gateway | ✅ **Allowed** | ✅ **Allowed** | ✅ **Allowed** | ✅ **Allowed** | ✅ **Allowed** |
| `/admin/setup-password` | Invite Token Account Initialization | 🔒 *Token Gated* | 🔒 *Token Gated* | 🔒 *Token Gated* | 🔒 *Token Gated* | 🔒 *Token Gated* |
| `/admin/change-password` | Admin Password Rotation Portal | ⛔ *-> /admin/login* | ⛔ *-> /admin/login* | ✅ **Allowed** *(Own)* | ✅ **Allowed** *(Own)* | ✅ **Allowed** *(Own)* |
| `/admin/dashboard` | Recruiter Candidate Command Center | ⛔ *-> /admin/login* | ⛔ *-> /admin/login* | ✅ **Allowed** *(No Export)* | ✅ **Allowed** | ✅ **Allowed** |
| `/admin/hire-requests` | Customer Hire Requests Manager | ⛔ *-> /admin/login* | ⛔ *-> /admin/login* | ✅ **Allowed** | ⛔ *-> /admin/dashboard* | ✅ **Allowed** |
| `/admin/roles` | Engineering Tracks & Tech Moderation | ⛔ *-> /admin/login* | ⛔ *-> /admin/login* | ⛔ *-> /admin/dashboard* | ✅ **Allowed** | ✅ **Allowed** |
| `/admin/users` | Administrator Clearance Management | ⛔ *-> /admin/login* | ⛔ *-> /admin/login* | ⛔ *-> /admin/dashboard* | ⛔ *-> /admin/dashboard* | ✅ **Allowed** |
| `/admin/seo` | SEO, GTM, Meta & Crawler Engine | ⛔ *-> /admin/login* | ⛔ *-> /admin/login* | ⛔ *-> /admin/dashboard* | ⛔ *-> /admin/dashboard* | ✅ **Allowed** |

---

## 3. Action & Data Mutation Matrix

| Operation / Capability | Anonymous | Candidate User | Sales Exec | HR Exec | Super Admin |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Submit New Candidate Application** | ✅ Yes | ⚠️ Blocks Existing Email/Phone (`409`) | ✅ Yes | ✅ Yes | ✅ Yes |
| **Submit Customer Hire Request** | ✅ Yes | ✅ Yes | ✅ Yes | ✅ Yes | ✅ Yes |
| **List Candidate Directory / View PII** | ❌ `403 Forbidden` | ⚠️ Own Record Only *(OTP JWT)* | ✅ Full Access | ✅ Full Access | ✅ Full Access |
| **View / Stream Private Candidate Resume** | ❌ `403 Forbidden` | ✅ Own Record Only | ✅ Full Access | ✅ Full Access | ✅ Full Access |
| **Update Own Availability, Overlap & Resume** | ❌ No | ✅ Yes *(OTP Gated)* | ❌ No | ❌ No | ✅ Admin Override |
| **Edit Candidate Pipeline Stage & Notes** *(incl. `Rejected / Archived`)* | ❌ No | ❌ No | ✅ Yes | ✅ Yes | ✅ Yes |
| **Export Candidates to Excel (`.xlsx`) / CSV** | ❌ No | ❌ No | ❌ **Forbidden** | ✅ **Authorized** | ✅ **Authorized** |
| **View, Update & Delete Client Hire Requests** | ❌ No | ❌ No | ✅ Yes | ❌ Forbidden | ✅ Yes |
| **Export Client Hire Requests (CSV UI)** | ❌ No | ❌ No | ❌ Forbidden | ❌ Forbidden | ✅ **Authorized** |
| **Manage Engineering Tracks & Tech Queue** | ❌ No | ❌ No | ❌ Forbidden | ✅ Yes | ✅ Yes |
| **Configure DigitalOcean Spaces Resume Storage** | ❌ No | ❌ No | ❌ Forbidden | ❌ Forbidden | ✅ **Authorized** |
| **Trigger Legacy Resume Migration Batches** | ❌ No | ❌ No | ⚠️ *API Only* | ⚠️ *API Only* | ✅ **Authorized** *(UI & API)* |
| **Manage Admin Users & Invite Links** | ❌ No | ❌ No | ❌ Forbidden | ❌ Forbidden | ✅ **Authorized** |
| **Manage Global & Page SEO / Crawlers** | ❌ No | ❌ No | ❌ Forbidden | ❌ Forbidden | ✅ **Authorized** |

---

## 4. API Endpoints Protection & Security Rules

Server-side route handlers enforce `requireAdminAuth(req, permissionCheck)` from `lib/auth/server-auth.ts`:

| Endpoint Route | HTTP Method | Permission Helper / Rule | Unauthenticated | Unauthorized Role | Authorized Success |
| :--- | :---: | :--- | :---: | :---: | :---: |
| `/api/candidates` | `GET` | Directory requires `canAccessCandidatePipeline`; `?email=` allows Pre-OTP Phone/Resume/Notes-Redacted lookup or Verified Candidate `Bearer JWT` *(excludes `rejected` by default)* | `403` *(Directory)* / `200` *(?email= Redacted)* | `403 Forbidden` *(Directory)* | `200` *(Own Record / Admin Full PII)* |
| `/api/candidates` | `POST` | Public Intake Application *(blocks existing email or international phone with `409`; DO Spaces required)* | `201 Created` | N/A | `201 Created` |
| `/api/candidates/check-exists` | `POST` | Public Step 1 Uniqueness Check *(country-code-aware phone + email; returns `{ exists, matchedBy }` only; zero PII)* | `200 OK` | N/A | `200 OK` |
| `/api/candidates` | `PATCH` | `canAccessCandidatePipeline` or Verified Supabase Candidate Email JWT | `401 Unauthorized` | `403 Forbidden` | `200 OK` |
| `/api/candidates/[id]` | `GET` / `PATCH` | `canAccessCandidatePipeline` *(Zod `candidateStagePatchSchema` incl. `rejected`)* | `401 Unauthorized` | `403 Forbidden` | `200 OK` |
| `/api/candidates/resume` | `GET` | Admin Session, Candidate Owner Email, Query Token, or Internal Referer | `403 Forbidden` | `403 Forbidden` | `200 OK` *(`no-store` stream)* |
| `/api/hire-requests` | `GET` | `canAccessHireRequests` *(defaults to active statuses excluding `closed`; `?export=true` allowed for Sales/Super at API, UI export gated to Super)* | `401 Unauthorized` | `403 Forbidden` *(HR)* | `200 OK` *(Sales, Super)* |
| `/api/hire-requests` | `POST` | Public Client Hire Intake *(shared Zod limits & anti-gibberish guards)* | `201 Created` | N/A | `201 Created` |
| `/api/hire-requests/[id]` | `GET` / `PATCH` / `DELETE` | `canAccessHireRequests` *(dossier hydration, Zod `hireRequestPatchSchema`, delete)* | `401 Unauthorized` | `403 Forbidden` *(HR)* | `200 OK` *(Sales, Super)* |
| `/api/roles` | `GET` | Public Open Tracks / Admin All *(paginated & summary modes)* | `200` *(Open Only)* | `200` *(Open Only)* | `200` *(All)* |
| `/api/roles` / `/api/roles/[id]` | `POST` / `PUT` / `DELETE` | `canManageRolesAndTech` | `401 Unauthorized` | `403 Forbidden` *(Sales)* | `200` / `201` |
| `/api/technologies` | `GET` / `POST` | Public Approved / Admin All (`GET`); Open Submission with canonical + typo dedup (`POST`) | `200` / `201` | N/A | `200` / `201` |
| `/api/technologies` | `PATCH` / `DELETE` | `canManageRolesAndTech` *(bulk approve/reject/delete technologies)* | `401 Unauthorized` | `403 Forbidden` *(Sales)* | `200 OK` |
| `/api/technologies/[id]` | `PUT` / `DELETE` | `canManageRolesAndTech` | `401 Unauthorized` | `403 Forbidden` *(Sales)* | `200 OK` |
| `/api/technologies/merge` | `POST` | `canManageRolesAndTech` *(merge duplicate techs into target)* | `401 Unauthorized` | `403 Forbidden` *(Sales)* | `200 OK` |
| `/api/admin/roles-tech-stats` | `GET` | `canManageRolesAndTech` *(lightweight role & technology counts)* | `401 Unauthorized` | `403 Forbidden` *(Sales)* | `200 OK` |
| `/api/admin/storage-config` | `GET` / `POST` | `canManageAdminUsers` *(DigitalOcean Spaces config & connection test)* | `401 Unauthorized` | `403 Forbidden` *(Sales, HR)* | `200 OK` *(Super)* |
| `/api/admin/migrate-resumes` | `GET` / `POST` | `canAccessCandidatePipeline` *(batched DO Spaces resume migration; UI gated to `canManageAdminUsers`)* | `401 Unauthorized` | `403 Forbidden` | `200 OK` |
| `/api/admin/users` | `GET` / `POST` / `PATCH` / `DELETE` | `canManageAdminUsers` | `401 Unauthorized` | `403 Forbidden` | `200` / `201` *(Super)* |
| `/api/admin/seo` | `GET` / `POST` | `canManageSeo` *(global SEO, GTM/GA4, Schema.org, `robots.txt` & `llms.txt` config)* | `401 Unauthorized` | `403 Forbidden` | `200 OK` *(Super)* |
| `/api/admin/login` / `logout` / `change-password` / `setup-password` | `POST` / `GET` | Password / Invite Token Verification | `401` / `400` | N/A | `200 OK` |
| `/api/seo` | `GET` | Public Read-Only SEO Config | `200 OK` | N/A | `200 OK` |

---

## 5. Field-Level PII Visibility & Redaction

Under our Privacy Policy and GDPR Article 5(1)(c) data minimization principles, unauthenticated directory listing (`GET /api/candidates` without `?email=`) is denied with **`403 Forbidden`**, and pre-OTP email lookups redact sensitive contact/resume/note fields server-side:

| Candidate Record Attribute | Unauthenticated Directory (`GET /api/candidates`) | Pre-OTP Self-Service Lookup (`?email=`, No JWT) | Verified Candidate (Own OTP `Bearer JWT`) | Recruiter / Admin Response |
| :--- | :---: | :---: | :---: | :---: |
| `id` | `403 Forbidden` | Returned *(UUID)* | Direct UUID | Direct UUID |
| `full_name` | `403 Forbidden` | Returned | Full Legal Name | Full Legal Name |
| `email` | `403 Forbidden` | Returned *(Queried Email)* | Full Email | Full Email |
| `phone_number` | `403 Forbidden` | `""` *(Redacted)* | Full Phone | Full Phone |
| `primary_role` / `tech_stack` | `403 Forbidden` | Visible | Visible | Visible |
| `overlap_hours_per_day` / `availability_status` | `403 Forbidden` | Visible | Visible | Visible |
| `written_pitch` | `403 Forbidden` | Visible | Visible | Visible |
| `resume_url` / `resume_filename` | `403 Forbidden` | `""` *(Redacted)* | Proxy Stream (`Talent Pulse/...`) | Proxy Stream (`Talent Pulse/...`) |
| `video_pitch_url` | `403 Forbidden` | Visible | Direct URL | Direct Video Player |
| `internal_notes` | `403 Forbidden` | `""` *(Redacted)* | `""` *(Hidden)* | Unrestricted Access |
| `pipeline_stage` | `403 Forbidden` | Returned | Returned | Unrestricted Access |

---

## 6. Authentication & Secret Lifecycle

1. **Password Encryption**:
   - Algorithm: PBKDF2 with SHA-512, 100,000 iterations, 64-byte derived key.
   - Salt: 16 random bytes (`crypto.randomBytes(16)`), stored per admin user.
2. **Session Verification**:
   - Payload: Base64url JSON (`userId`, `email`, `role`, `exp` 24h expiry, random `nonce`) signed with HMAC-SHA256.
   - Transport: HTTP-Only, `SameSite=None`, `Secure` cookie (`admin_session`) plus `Authorization: Bearer <token>` / `x-admin-token` header support.
3. **Password Rotation**:
   - Newly provisioned or password-reset admin accounts are flagged `must_change_password: true` and forced onto `/admin/change-password` before accessing dashboard tools.
4. **Candidate Self-Service OTP Authentication**:
   - Candidates verify ownership via Supabase Auth Email OTP (`/candidate/update`), obtaining a short-lived Supabase session JWT sent via `Authorization: Bearer <token>`.
   - `/api/candidates` (`GET` and `PATCH`) validates the token server-side via `supabase.auth.getUser(token)` and restricts access strictly to records whose `email` matches the verified JWT email.
