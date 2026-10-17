// Is this build the review copy rather than the real website? Decided in next.config.ts:
// on Vercel it's a preview unless SITE_LIVE=true is set there. A preview shows a notice
// and asks search engines not to list it.
export const IS_PREVIEW = process.env.NEXT_PUBLIC_PREVIEW === 'true'

// Forms (contact, newsletter, donations) work on the live site, and on a preview when
// FORMS_ON=true is set (M-Pesa then runs in Safaricom's test mode, so no real money moves).
export const FORMS_ON = !IS_PREVIEW || process.env.NEXT_PUBLIC_FORMS_ON === 'true'
