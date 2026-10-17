import { siFacebook, siInstagram, siWhatsapp, siX, type SimpleIcon } from 'simple-icons'
import { org } from '@/data/org'

const ICONS: Record<string, SimpleIcon> = { Facebook: siFacebook, X: siX, Instagram: siInstagram, 'WhatsApp channel': siWhatsapp }

// Najdah's social media accounts as round icon links (labels in data/org.js)
export default function SocialLinks({ className = '', size = 16 }) {
  if (!org.social.length) return null
  return (
    <ul aria-label="Najdah on social media" className={`flex items-center gap-2 ${className}`}>
      {org.social.map((l) => {
        const icon = ICONS[l.label]
        return (
          <li key={l.label}>
            <a
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Najdah on ${l.label} (opens in a new tab)`}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-amber hover:text-ink"
            >
              {icon ? (
                <svg viewBox="0 0 24 24" width={size * 0.85} height={size * 0.85} fill="currentColor" aria-hidden="true">
                  <path d={icon.path} />
                </svg>
              ) : (
                <span className="text-xs">{l.label[0]}</span>
              )}
            </a>
          </li>
        )
      })}
    </ul>
  )
}
