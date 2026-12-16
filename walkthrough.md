# Reloka Trust & Safety Walkthrough

# Security Summary

This pass reviewed the entire Reloka app to hide unverified sample listings, lock down user data, disable unfinished payment and buddy features, and keep server and database rules tight.

## What Is Protected

1. **Sample listings cannot look real**: Sample schools, employers, and lawyers are hidden by default and only appear inside a collapsed "Show example format" box clearly marked "Example only. Not a real recommendation." Real listings only show a verified badge when an official register link, registration or licence number, and check date are all present; otherwise they show "Not verified yet." All invented ratings, reviews, photos, and fee quotes were removed, and every card has a "Report a problem" button.
2. **Escrow payments and expat buddies are turned off**: Pages, buttons, and payment forms for protected escrow and expat buddies are hidden in the app, and their server endpoints now return a "This feature is coming later" (`410`) response. Their database collections are locked to deny all reads and writes.
3. **Privacy consent, upload limits, and data deletion**: Sign-up and document uploads require an unchecked consent box to be ticked first, uploads only accept PDF, JPG, JPEG, or PNG files up to 5 MB with a clear safety warning, each document has a "Delete" button, and signed-in users can open "My Data" to download their stored data as JSON or delete their account and records. Draft Privacy Policy and Terms of Use pages are linked in the footer and sign-up screen.
4. **Admin protection and partner privacy**: Partner approval endpoints, admin partner review lists, roadmap orders, and rule-update admin routes all require a valid admin sign-in token. Partner applications stay hidden until an admin checks an official register link, licence number, and check date, and public listings at `/api/partners/published` strip all private emails, phone numbers, and bank details.
5. **Rate limits and database rules**: Question, summary, full-refresh, and admin sign-in routes use sliding-window rate limits to return HTTP `429` if overused. Database rules enforce default-deny, owner-only access to profiles, documents, and checklists, verified admin checks, and strict field and size limits.
6. **Official 3 Nov 2026 Canada points rules**: Express Entry CRS now uses the 1,270-point maximum with Labour Market Integration (`Math.max` of Canadian work experience and qualifying job-offer wage tier, up to 150 single or 140 with a partner), awards 0 extra points or priority for an LMIA, awards 0 points for unconfirmed wage tiers ("Not confirmed yet. Please check the official website"), and marks exact local CAD wage amounts for review in the admin page.

## PoC Verification

Checks run directly against the updated app and rules:

1. **Unauthenticated admin protection**: Sending a `POST` request to `/api/attorneys/admin/approve` or `/api/admin/partners/approve` without an admin sign-in token returns HTTP `401`.
2. **Partner privacy check**: Submitting a lawyer application with a private email, phone number, and bank details and then reading `/api/partners/published` returns only public approved entries with zero private contact or bank fields.
3. **Disabled feature check**: Calling `/api/escrow/action`, `/api/attorneys/stripe-connect/create-session`, and `/api/notifications/attorney-escrow-invite` returns HTTP `410` (`"This feature is coming later."`).
4. **Rate limit check**: Sending repeated login requests beyond the 10-attempt window triggers HTTP `429`.
5. **Upload file safety check**: `validateUploadFile` accepts `.pdf`, `.jpg`, `.jpeg`, and `.png` files at or under 5 MB, and rejects `.exe`, `.svg`, `.html`, and files over 5 MB.
6. **Canada points math & content audit check**: `calculateCRSScore` returns `0` job-offer points when `jobOfferWageTier` is `UNCONFIRMED`, scores `50` / `70` / `100` for `1.3x` / `1.5x` / `2.0x`, uses the larger of Option A and Option B rather than adding them, caps total CRS at `1,270`, and `runWholeSiteMixUpAudit()` passes with zero mix-ups.
7. **Database rules syntax check**: The Firestore security rules file passes rule checks with zero errors and zero warnings and is deployed cleanly.
