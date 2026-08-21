# Decision Log

## DEC-001

Decision: Use WhatsApp for Version 1 enquiries and ordering.  
Reason: Faster launch and lower infrastructure complexity.  
Future: Integrate Brevo, CRM, lead storage, and commerce only when requested.

## DEC-002

Decision: Default to Server Components and isolate client interactivity.  
Reason: Minimise JavaScript and preserve performance.

## DEC-003

Decision: Represent unavailable content with explicit placeholders.  
Reason: Protect credibility and prevent fabricated information.

## DEC-004

Decision: Generate countdown tones with the Web Audio API after explicit visitor interaction.  
Reason: Avoid an unnecessary audio asset and respect browser autoplay restrictions.  
Future: Replace with an approved brand sound if one is supplied.

## DEC-005

Decision: Mark the launch experience as seen in session storage after the reveal.  
Reason: Prevent repeated countdowns in the same visit while showing it to new launch-window visitors.

## DEC-006

Decision: Keep the homepage solution taxonomy in structured TypeScript data and generate WhatsApp enquiries entirely in the browser.  
Reason: Enable reuse, avoid a Version 1 database, and minimise collection of personal information.  
Future: Replace the handoff adapter with CRM or Brevo integration while preserving the same user flow.

## DEC-007

Decision: Emit analytics integration events through a browser custom event without names, phone numbers, or free-text details.  
Reason: Prepare meaningful measurement points without collecting unnecessary personally identifiable information.

## DEC-008

Decision: Store unknown team names, profiles, and links as `null` rather than placeholder identity strings in structured data.  
Reason: Ensure the data model cannot accidentally present unverified content as a real person or biography.  
Future: Replace null values only after receiving approved team information.

## DEC-009

Decision: Reuse the M02 audience taxonomy for the Solutions page and keep the page itself server-rendered.  
Reason: Maintain one source of truth for problems and possible solutions while avoiding duplicate interactive logic or additional client JavaScript.  
Future: Audience-specific routes may extend this shared data model when verified content warrants deeper pages.

## DEC-010

Decision: Keep the Projects page `noindex` and exclude it from the sitemap while the published project dataset is empty.  
Reason: Search engines and visitors should not treat content requests or placeholders as evidence of completed work.  
Future: Add only verified case studies, then remove `noindex` and add the route and case studies to the sitemap.

## DEC-011

Decision: Model published projects as complete records rather than permitting partially populated public cards.  
Reason: Enforce the required case-study evidence and reduce the risk of accidental fabricated or incomplete claims.

## DEC-012

Decision: Publish only the four organisation names supplied in the approved brief while keeping their supporting fields null and the route `noindex`.  
Reason: The relationship names are available, but logos, project categories, testimonials, and case-study links are not yet verified or approved.  
Future: Add supporting fields individually after approval, then make the showcase indexable.

## DEC-013

Decision: Exclude the unnamed private school from all public data and page copy.  
Reason: Its identity and publication permission are unverified.  
Future: Add it only after receiving the confirmed organisation name and approval.

## DEC-014

Decision: Keep the published Store catalogue empty and the route noindex until real models, descriptions, prices, availability, and photographs are verified.  
Reason: The approved brief names product categories but does not provide publishable inventory facts.  
Future: Add complete product records individually, then make the Store indexable and include it in the sitemap.

## DEC-015

Decision: Use a category-based WhatsApp availability request for Version 1 instead of a cart, checkout, or payment collection.  
Reason: This provides a useful ordering handoff without implying stock or price and preserves the brief’s lean architecture.  
Future: The complete product model can support cart, payments, inventory, tracking, and customer accounts when explicitly requested.
