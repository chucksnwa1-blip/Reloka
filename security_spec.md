# Reloka Security Specification

This document explains in plain everyday language what rules protect user accounts, uploaded documents, partner submissions, and admin controls on Reloka.

## 1. Core Data Rules

1. **Private by default**: Nothing in the database can be read or changed unless a specific rule allows it.
2. **Every user owns only their own records**: A signed-in user can only read, save, update, or delete their own profile, checklist, and uploaded document records. They can never view or edit another person's profile or files.
3. **Partner submissions stay private until reviewed**: Lawyers, schools, and sponsoring employers cannot publish themselves, cannot change their own status to approved, and cannot let the public read their private contact emails, phone numbers, or bank details. Only a verified Reloka administrator can approve a listing after checking the official register link, registration number, and check date. Public pages only receive approved listings from `/api/partners/published` with all private contact details removed.
4. **Disabled features stay locked**: Payment escrow and expat buddy features are coming later, so their database collections block all reads and writes from clients and their server routes return a coming-later response (`410`).
5. **Safe IDs and size limits**: Document IDs must use only letters, numbers, dashes, and underscores (128 characters max), and text fields have strict length limits so nobody can overload storage.
6. **Verified admin checks**: Admin endpoints require a valid admin sign-in token. Database admin overrides check either an entry in the `admins` list or the verified Reloka owner email with confirmed email verification.

## 2. Twelve Blocked Attack Attempts ("Dirty Dozen")

Every check below is blocked before data is saved or returned:

1. **Reading someone else's profile**: Signed-in User B tries to read `/userProfiles/userA` -> **Blocked** (owner ID does not match).
2. **Saving a document under another person's name**: User B tries to save `/documents/doc1` with `userId: "userA"` -> **Blocked** (incoming `userId` must match the signed-in user).
3. **Listing everyone's uploaded files**: User B runs a query on `/documents` without filtering to their own `userId` -> **Blocked** (list rule requires `resource.data.userId == request.auth.uid`).
4. **Self-approving a lawyer, school, or employer listing**: An applicant submits `/attorneyApplications/app1` with `status: "APPROVED_PUBLISHED"` -> **Blocked** (new submissions must have `status == "PENDING_REVIEW"`).
5. **Switching a submitted application to approved after saving**: Applicant updates `/universityApplications/u1` changing `status` from `"PENDING_REVIEW"` to `"APPROVED_PUBLISHED"` -> **Blocked** (only an admin can change `status` or `approvedAt`).
6. **Reading another applicant's private email or phone number**: Any visitor or another user tries to read `/attorneyApplications`, `/universityApplications`, or `/employerApplications` -> **Blocked** (only the owner or an admin can read raw applications; the public endpoint strips all private contact fields).
7. **Stealing ownership of a record during an update**: User updates `/documents/doc1` and tries to change `userId` from `"userA"` to `"userB"` -> **Blocked** (`userId` cannot change after creation).
8. **Adding hidden extra fields ("shadow fields")**: User sends an unexpected field such as `isAdmin: true` or `isVerified: true` inside `/userProfiles` or `/admins` -> **Blocked** (rules allow only expected fields and block client writes to `/admins`).
9. **Spoofing the admin email without verification**: An attacker creates an unverified account using the admin email and tries to write as admin -> **Blocked** (admin email check requires `email_verified == true`).
10. **Writing to disabled escrow or expat buddy collections**: Client tries to create a record in `/escrowContracts` or `/expatBuddyRequests` -> **Blocked** (all access disabled while coming later).
11. **Oversized ID or text poisoning**: Request tries to create a document with a 1,500-character ID or giant text string -> **Blocked** (`isValidId` and string length checks reject it).
12. **Approving a partner or admin endpoint without signing in**: Client calls `/api/admin/partners/approve` or `/api/attorneys/admin/approve` without an admin token -> **Blocked** (returns HTTP `401`).
