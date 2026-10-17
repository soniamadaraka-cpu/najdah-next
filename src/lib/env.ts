// Is this build the review copy rather than the real website? Decided in next.config.ts:
// on Vercel it's a preview unless SITE_LIVE=true is set there. A preview shows a notice,
// switches the forms off and asks search engines not to list it.
export const IS_PREVIEW = process.env.NEXT_PUBLIC_PREVIEW === 'true'
