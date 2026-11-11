import type { ReactNode } from 'react'
import Link from '@/components/Link'
import EnglishOnly from '@/components/EnglishOnly'
import { org, LEGAL_UPDATED } from '@/data/org'

// The four legal pages share one layout. Wording reflects what the site actually does
// (see README "Privacy and legal"); have it reviewed by a Kenyan lawyer before launch.

function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <EnglishOnly>
    <article className="container-x max-w-3xl py-14 md:py-20">
      <h1 className="text-3xl font-bold md:text-4xl">{title}</h1>
      <p className="mt-3 text-sm text-gray-600">Last updated: {LEGAL_UPDATED}</p>
      <div className="legal mt-10 space-y-5 leading-relaxed text-gray-800">{children}</div>
    </article>
    </EnglishOnly>
  )
}

const H = ({ children }: { children: ReactNode }) => <h2 className="pt-6 text-xl font-bold text-ink">{children}</h2>
const Email = () => (
  <a href={`mailto:${org.email}`} className="text-magenta underline">
    {org.email}
  </a>
)
const Who = () => (
  <>
    {org.name} ({org.shortName}){org.registration ? `, ${org.registration}` : ''}, {org.address ? `${org.address}, ` : ''}
    {org.city}
  </>
)

export function Privacy() {
  return (
    <LegalPage title="Privacy policy">
      <p>
        This policy explains what personal information <Who /> ("Najdah", "we") collects through this
        website, why, and the choices you have. We follow Kenya's Data Protection Act, 2019.
      </p>

      <H>Who is responsible for your information</H>
      <p>
        Najdah is the data controller for information collected on this website. For any privacy question or
        request, email <Email />.
      </p>

      <H>What we collect and why</H>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b-2 border-gray-300">
              <th scope="col" className="py-2 pr-4">When you…</th>
              <th scope="col" className="py-2 pr-4">We collect</th>
              <th scope="col" className="py-2">So that we can</th>
            </tr>
          </thead>
          <tbody className="align-top">
            <tr className="border-b border-gray-200">
              <td className="py-2 pr-4">Send a message</td>
              <td className="py-2 pr-4">Your name, email address, the subject and your message</td>
              <td className="py-2">Read and reply to your message</td>
            </tr>
            <tr className="border-b border-gray-200">
              <td className="py-2 pr-4">Subscribe to updates</td>
              <td className="py-2 pr-4">Your email address</td>
              <td className="py-2">Send you field updates and appeal news, with your consent</td>
            </tr>
            <tr className="border-b border-gray-200">
              <td className="py-2 pr-4">Donate by M-Pesa</td>
              <td className="py-2 pr-4">
                Your phone number, the amount and type of gift, your name if you give it, and the M-Pesa receipt
                number. You confirm the payment on IntaSend's page.
              </td>
              <td className="py-2">Process your gift and keep the financial records the law requires</td>
            </tr>
            <tr className="border-b border-gray-200">
              <td className="py-2 pr-4">Donate by card</td>
              <td className="py-2 pr-4">
                The amount and type of gift, your email, your name if you give it, and a payment reference. You enter
                your card details on IntaSend's page; we never see or store them.
              </td>
              <td className="py-2">Process your gift, send a receipt and keep financial records</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        We ask only for what each form needs; fields marked optional can be left empty. To block spam, our
        server keeps a count of form submissions per internet (IP) address for 15 minutes; the address is not
        saved.
      </p>
      <p>
        We do not use advertising, tracking or analytics tools, and we never sell or rent your information.
      </p>

      <H>Who we share it with</H>
      <p>We share information only with the services that run the website and payments for us:</p>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          <strong>IntaSend</strong>, a Kenyan payment service provider, processes M-Pesa and card payments; see{' '}
          <a href="https://intasend.com/privacy-policy" className="text-magenta underline">
            IntaSend's privacy policy
          </a>
          . M-Pesa payments also pass through <strong>Safaricom</strong>.
        </li>
        <li>
          <strong>Our web hosting and email providers</strong> store the website's data and deliver messages to
          our team.
        </li>
        <li>
          <strong>OpenStreetMap</strong>: the maps on our Our work and Contact pages load map images from
          OpenStreetMap's servers, which receive your IP address. See the{' '}
          <a href="https://osmfoundation.org/wiki/Privacy_Policy" className="text-magenta underline">
            OpenStreetMap Foundation privacy policy
          </a>
          .
        </li>
      </ul>
      <p>We may also disclose information when Kenyan law requires it.</p>

      <H>How long we keep it</H>
      <ul className="list-disc space-y-2 pl-6">
        <li>Messages: until we have dealt with them, and no longer than 12 months.</li>
        <li>Subscriber emails: until you unsubscribe.</li>
        <li>Donation records: as long as Kenyan tax and accounting law requires.</li>
      </ul>

      <H>Your rights</H>
      <p>Under the Data Protection Act, 2019 you have the right to:</p>
      <ul className="list-disc space-y-2 pl-6">
        <li>be told how your information is used (this policy);</li>
        <li>see the information we hold about you;</li>
        <li>have wrong or misleading information corrected or deleted;</li>
        <li>object to or withdraw your consent for our use of your information;</li>
        <li>receive your information in a portable format.</li>
      </ul>
      <p>
        To use any of these rights, email <Email />. You can unsubscribe from updates at any time on our{' '}
        <Link href="/unsubscribe" className="text-magenta underline">
          unsubscribe page
        </Link>
        . If you are not happy with how we handle your information, you can complain to the{' '}
        <a href="https://www.odpc.go.ke" className="text-magenta underline">
          Office of the Data Protection Commissioner
        </a>
        .
      </p>

      <H>Children and photos</H>
      <p>
        This website is meant for adults; please do not send us personal information about a child through it.
        If you see a photo of yourself or your child on this site and would like it removed, email <Email /> and
        we will take it down.
      </p>

      <H>Keeping it safe</H>
      <p>
        The website uses an encrypted (https) connection. Only authorised Najdah staff can see messages,
        subscribers and donations, through a password-protected dashboard.
      </p>

      <H>Changes</H>
      <p>If we change this policy, we will update it here and change the date at the top.</p>
    </LegalPage>
  )
}

export function Terms() {
  return (
    <LegalPage title="Terms of Use">
      <p>
        These terms apply when you use this website, run by <Who />. By using the site you agree to them.
      </p>

      <H>Using this website</H>
      <p>
        You may use this site to learn about our work, contact us, subscribe to updates and donate. Please do not
        misuse it: for example by sending spam, trying to break its security, or submitting someone else's
        details without their permission.
      </p>

      <H>Donations</H>
      <p>
        Gifts made through this site are voluntary donations to Najdah. The{' '}
        <Link href="/refunds" className="text-magenta underline">
          Donation &amp; refund policy
        </Link>{' '}
        explains how payments, receipts and refunds work. We record the type of gift you choose (Sadaqah, Zakat,
        Qurbani or General).
      </p>

      <H>Our content</H>
      <p>
        The text, photos, logo and design of this site belong to Najdah unless stated otherwise. You may share
        links to our pages. Please ask us before copying or reusing our photos or content. Map data is
        © OpenStreetMap contributors.
      </p>

      <H>Accuracy and links</H>
      <p>
        We work to keep the information on this site accurate and up to date, but it may change and is provided
        for general information. Links to other websites are provided for convenience; we are not responsible for
        their content.
      </p>

      <H>Liability</H>
      <p>
        To the extent the law allows, Najdah is not liable for any loss arising from use of this website. Nothing
        in these terms limits rights you have under Kenyan consumer law.
      </p>

      <H>Governing law</H>
      <p>These terms are governed by the laws of Kenya, and the courts of Kenya have jurisdiction.</p>

      <H>Contact</H>
      <p>
        Questions about these terms: <Email />.
      </p>
    </LegalPage>
  )
}

export function Refunds() {
  return (
    <LegalPage title="Donation & refund policy">
      <p>Thank you for supporting Najdah. This page explains how donations made on this website work.</p>

      <H>Making a donation</H>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          Online gifts are processed by IntaSend. You pay on IntaSend's secure page, then come back to this website.
        </li>
        <li>M-Pesa gifts are in Kenyan shillings. You confirm the payment with your M-Pesa PIN on your phone.</li>
        <li>Card gifts are in the currency shown on the donation form.</li>
        <li>
          Receipts: Safaricom sends an M-Pesa confirmation SMS. For card gifts, IntaSend sends a payment confirmation
          to the email address you give.
        </li>
      </ul>

      <H>Refunds</H>
      <p>
        Donations are gifts and are normally not refundable. If a mistake was made, for example the wrong amount,
        a gift sent twice, or a payment you did not authorise, email <Email /> within 30 days with the M-Pesa or
        card receipt. Once we confirm the error, we refund the full amount to the same M-Pesa number or card. Card
        refunds can take 5 to 10 working days to appear on your statement.
      </p>
      <p>
        Qurbani gifts cannot be refunded once the animal has been bought or the sacrifice has taken place.
      </p>

      <H>Questions</H>
      <p>
        For any question about a donation, email <Email />.
      </p>
    </LegalPage>
  )
}

export function Cookies() {
  return (
    <LegalPage title="Cookie policy">
      <p>
        Cookies are small files a website stores in your browser. This page explains how this website uses them.
      </p>

      <H>Visitors: no cookies</H>
      <p>
        This website does not set cookies for visitors. We do not use analytics, advertising or tracking tools, so
        we do not show a cookie banner. If that ever changes, we will ask for your consent first and update this
        page.
      </p>

      <H>Staff only: login cookie</H>
      <p>
        When Najdah staff sign in to the staff dashboard, the site sets one strictly necessary cookie,{' '}
        <code className="rounded bg-gray-100 px-1">najdah_admin</code>, to keep them signed in. It expires after
        12 hours and cannot be read by other websites.
      </p>

      <H>Other services</H>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          When you donate you move to IntaSend's payment page, where IntaSend's own cookies apply (see{' '}
          <a href="https://intasend.com/privacy-policy" className="text-magenta underline">
            IntaSend's privacy policy
          </a>
          ).
        </li>
        <li>
          Map images are loaded from OpenStreetMap's servers, which receive your IP address (see our{' '}
          <Link href="/privacy" className="text-magenta underline">
            Privacy policy
          </Link>
          ).
        </li>
      </ul>

      <H>Contact</H>
      <p>
        Questions: <Email />.
      </p>
    </LegalPage>
  )
}
