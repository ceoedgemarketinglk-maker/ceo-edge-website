import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail, MessageCircle, ShieldCheck } from "lucide-react";
import { GTM_ID, SITE_CONFIG, SITE_URL } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: `Privacy Policy | ${SITE_CONFIG.brandName}`,
  description: `How ${SITE_CONFIG.brandName} collects, uses, stores, and protects personal information from website visitors, enquiries, and advertising campaigns.`,
  path: "/privacy/",
});

const LAST_UPDATED = "20 December 2026";

const SECTIONS = [
  { id: "who-we-are", label: "1. Who we are" },
  { id: "data-we-collect", label: "2. Information we collect" },
  { id: "how-we-use", label: "3. How we use it & legal basis" },
  { id: "cookies-and-tags", label: "4. Cookies, analytics & ad tags" },
  { id: "third-parties", label: "5. Service providers & transfers" },
  { id: "retention-security", label: "6. Retention & security" },
  { id: "your-rights", label: "7. Your rights & opt-out choices" },
  { id: "automated-external", label: "8. External links & children" },
  { id: "contact", label: "9. Contact & updates" },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      {/* HEADER */}
      <section className="border-b border-[#D2D2D7] bg-[#FFFFFF] pb-12 pt-10 sm:pb-16 sm:pt-14">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#0071E3] hover:text-[#005BB5]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#0071E3]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
            <ShieldCheck className="h-3.5 w-3.5" />
            Privacy &amp; Data Protection
          </div>

          <h1 className="font-editorial mt-4 text-[34px] font-bold leading-[1.15] tracking-tight text-[#1D1D1F] sm:text-[46px]">
            Privacy Policy
          </h1>

          <p className="mt-4 text-base leading-[1.6] text-[#6E6E73] sm:text-[17px]">
            This Privacy Policy explains how {SITE_CONFIG.brandName} handles
            personal information when you visit{" "}
            <span className="font-medium text-[#1D1D1F]">
              {SITE_URL.replace(/^https?:\/\//, "")}
            </span>
            , submit an enquiry, contact us via WhatsApp or email, or interact
            with our advertising campaigns.
          </p>

          <p className="mt-3 text-xs font-medium text-[#6E6E73]">
            Last updated: {LAST_UPDATED}
          </p>

          {/* Quick Jump Links */}
          <nav
            aria-label="Privacy policy sections"
            className="mt-7 flex flex-wrap gap-2"
          >
            {SECTIONS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="inline-flex min-h-[36px] items-center rounded-full border border-[#D2D2D7] bg-[#F5F5F7] px-3.5 py-1.5 text-xs font-medium text-[#1D1D1F] transition-colors hover:border-[#0071E3] hover:bg-[#FFFFFF] hover:text-[#0071E3]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* BODY */}
      <article className="bg-[#FFFFFF] pb-24 pt-12 sm:py-16">
        <div className="mx-auto max-w-4xl space-y-12 px-5 sm:px-6 lg:px-8">
          {/* 1. Who we are */}
          <section id="who-we-are" className="scroll-mt-24">
            <h2 className="font-editorial text-2xl font-bold text-[#1D1D1F]">
              1. Who we are
            </h2>
            <p className="mt-3 text-base leading-[1.65] text-[#6E6E73]">
              {SITE_CONFIG.brandName} is a founder-led marketing strategy and
              paid campaign management consultancy operated by{" "}
              <span className="font-medium text-[#1D1D1F]">
                {SITE_CONFIG.founderName}
              </span>{" "}
              ({SITE_CONFIG.locationLabel}). For the purposes of applicable data
              protection laws, {SITE_CONFIG.brandName} is the data controller
              for personal information submitted directly through this website.
            </p>
            <div className="mt-4 rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] p-5 text-sm leading-relaxed text-[#1D1D1F]">
              <p>
                <strong>Business name:</strong> {SITE_CONFIG.brandName}
              </p>
              <p>
                <strong>Principal / Privacy contact:</strong>{" "}
                {SITE_CONFIG.founderName}
              </p>
              <p>
                <strong>Location:</strong> {SITE_CONFIG.locationLabel}
              </p>
              <p>
                <strong>Email:</strong>{" "}
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-[#0071E3] hover:underline"
                >
                  {SITE_CONFIG.email}
                </a>
              </p>
              <p>
                <strong>Phone / WhatsApp:</strong>{" "}
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="text-[#0071E3] hover:underline"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </p>
            </div>
          </section>

          {/* 2. Information we collect */}
          <section id="data-we-collect" className="scroll-mt-24">
            <h2 className="font-editorial text-2xl font-bold text-[#1D1D1F]">
              2. Information we collect
            </h2>
            <p className="mt-3 text-base leading-[1.65] text-[#6E6E73]">
              We collect only the information needed to respond to your enquiry,
              deliver our website securely, and measure our marketing. Depending
              on how you interact with us, this may include:
            </p>
            <ul className="mt-4 space-y-3 text-base leading-[1.6] text-[#6E6E73]">
              <li className="rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] p-4">
                <strong className="text-[#1D1D1F]">
                  Enquiry form details:
                </strong>{" "}
                Your name, business name or website (if provided), details about
                your marketing challenge, and your email address or WhatsApp
                number when you submit the &ldquo;Book a Free Call&rdquo; form.
              </li>
              <li className="rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] p-4">
                <strong className="text-[#1D1D1F]">
                  Direct communications:
                </strong>{" "}
                Messages, phone numbers, email addresses, profile details, and
                any business context you choose to share when contacting us via
                email, phone, WhatsApp, or LinkedIn.
              </li>
              <li className="rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] p-4">
                <strong className="text-[#1D1D1F]">
                  Technical &amp; usage data:
                </strong>{" "}
                IP address, browser type and version, operating system, device
                signals, referring page, pages viewed, and timestamps processed
                for website delivery, security, and performance monitoring.
              </li>
              <li className="rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] p-4">
                <strong className="text-[#1D1D1F]">
                  Interactive worksheet inputs:
                </strong>{" "}
                Entries typed into on-page planning worksheets and self-checks
                run in your browser; we do not receive or store those inputs
                unless you choose to send them to us via the enquiry form or
                WhatsApp.
              </li>
              <li className="rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] p-4">
                <strong className="text-[#1D1D1F]">
                  Marketing &amp; event signals:
                </strong>{" "}
                Interaction events pushed to our tag container (such as{" "}
                <code className="rounded bg-[#FFFFFF] px-1.5 py-0.5 text-xs text-[#1D1D1F]">
                  lead_form_submit
                </code>{" "}
                and{" "}
                <code className="rounded bg-[#FFFFFF] px-1.5 py-0.5 text-xs text-[#1D1D1F]">
                  whatsapp_click
                </code>
                ), plus cookie/pixel identifiers where analytics or advertising
                tags are active. We do not intentionally send raw names or email
                addresses inside standard advertising tags.
              </li>
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-[#6E6E73]">
              We do not collect sensitive personal data (such as health,
              biometric, financial account, or government ID numbers) through
              this website. Please do not include sensitive information in the
              enquiry form.
            </p>
          </section>

          {/* 3. How we use it & legal basis */}
          <section id="how-we-use" className="scroll-mt-24">
            <h2 className="font-editorial text-2xl font-bold text-[#1D1D1F]">
              3. How we use your information &amp; legal basis
            </h2>
            <p className="mt-3 text-base leading-[1.65] text-[#6E6E73]">
              We process personal information under Sri Lanka&apos;s Personal Data
              Protection Act, No. 9 of 2022 (as amended by Act No. 22 of 2025)
              and, where applicable to international visitors, equivalent
              standards such as the EU/UK GDPR. We never sell your personal
              information.
            </p>

            <div className="mt-5 overflow-x-auto rounded-2xl border border-[#D2D2D7]">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="border-b border-[#D2D2D7] bg-[#F5F5F7] text-xs font-semibold uppercase tracking-wider text-[#1D1D1F]">
                  <tr>
                    <th className="px-4 py-3">Purpose</th>
                    <th className="px-4 py-3">Typical basis</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D2D2D7] text-[#6E6E73]">
                  <tr>
                    <td className="px-4 py-3 text-[#1D1D1F]">
                      Responding to call requests, WhatsApp messages, and email
                      enquiries, and preparing proposals or strategy sessions.
                    </td>
                    <td className="px-4 py-3">
                      Steps prior to entering a contract / your consent in
                      submitting an enquiry
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-[#1D1D1F]">
                      Operating, hosting, securing, and troubleshooting the
                      website and preventing spam or abuse.
                    </td>
                    <td className="px-4 py-3">Legitimate interests</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-[#1D1D1F]">
                      Measuring site traffic, ad campaign performance, and
                      showing relevant follow-up ads (where active).
                    </td>
                    <td className="px-4 py-3">
                      Consent (where required, e.g. EU/EEA/UK) or legitimate
                      interests with opt-out
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-[#1D1D1F]">
                      Meeting legal, accounting, tax, or regulatory obligations.
                    </td>
                    <td className="px-4 py-3">Legal obligation</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 4. Cookies, analytics & ad tags */}
          <section id="cookies-and-tags" className="scroll-mt-24">
            <h2 className="font-editorial text-2xl font-bold text-[#1D1D1F]">
              4. Cookies, Google Tag Manager &amp; advertising tags
            </h2>
            <p className="mt-3 text-base leading-[1.65] text-[#6E6E73]">
              This website uses{" "}
              <strong className="text-[#1D1D1F]">Google Tag Manager</strong>{" "}
              (Container ID:{" "}
              <code className="rounded bg-[#F5F5F7] px-1.5 py-0.5 text-xs text-[#1D1D1F]">
                {GTM_ID}
              </code>
              ) to manage measurement and marketing scripts centrally. Depending
              on our active campaigns, the following third-party tools may be
              deployed through Google Tag Manager and may set cookies or similar
              identifiers:
            </p>

            <div className="mt-5 space-y-4">
              <div className="rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] p-5">
                <h3 className="font-editorial text-lg font-semibold text-[#1D1D1F]">
                  Google Analytics 4 &amp; Google Ads
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6E6E73]">
                  Used to understand website traffic, measure conversions (such
                  as enquiry submissions and WhatsApp clicks), limit ad
                  frequency, and deliver relevant remarketing ads to prior
                  visitors. Google tags may collect cookies/device identifiers,
                  IP address, page URL, and interaction events. See{" "}
                  <a
                    href="https://policies.google.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#0071E3] hover:underline"
                  >
                    Google&apos;s Privacy Policy
                  </a>{" "}
                  and{" "}
                  <a
                    href="https://policies.google.com/technologies/ads"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#0071E3] hover:underline"
                  >
                    Google Advertising Technologies
                  </a>
                  .
                </p>
              </div>

              <div className="rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] p-5">
                <h3 className="font-editorial text-lg font-semibold text-[#1D1D1F]">
                  Meta Pixel (Facebook &amp; Instagram Ads)
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6E6E73]">
                  Where enabled, the Meta Pixel helps measure Facebook and
                  Instagram ad performance, build custom or lookalike audiences,
                  and retarget site visitors. It may collect IP address, browser
                  and device signals, page URL/referrer, custom events, and
                  cookies such as <code className="text-[#1D1D1F]">_fbp</code>{" "}
                  and <code className="text-[#1D1D1F]">_fbc</code> (and Meta
                  account cookies when logged into Facebook). See{" "}
                  <a
                    href="https://www.facebook.com/privacy/policy/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#0071E3] hover:underline"
                  >
                    Meta&apos;s Privacy Policy
                  </a>
                  .
                </p>
              </div>

              <div className="rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] p-5">
                <h3 className="font-editorial text-lg font-semibold text-[#1D1D1F]">
                  LinkedIn Insight Tag
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6E6E73]">
                  Where enabled, the LinkedIn Insight Tag tracks B2B campaign
                  conversions, website demographics in aggregated form, and
                  enables retargeting on LinkedIn. Cookies and browsing data
                  collected are governed by{" "}
                  <a
                    href="https://www.linkedin.com/legal/privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#0071E3] hover:underline"
                  >
                    LinkedIn&apos;s Privacy Policy
                  </a>
                  .
                </p>
              </div>
            </div>
          </section>

          {/* 5. Service providers & cross-border transfers */}
          <section id="third-parties" className="scroll-mt-24">
            <h2 className="font-editorial text-2xl font-bold text-[#1D1D1F]">
              5. Service providers &amp; international transfers
            </h2>
            <p className="mt-3 text-base leading-[1.65] text-[#6E6E73]">
              We rely on trusted infrastructure and communication providers to
              operate this website and deliver client enquiries:
            </p>
            <ul className="mt-4 list-disc space-y-2.5 pl-5 text-base leading-[1.6] text-[#6E6E73]">
              <li>
                <strong className="text-[#1D1D1F]">Cloudflare Pages:</strong>{" "}
                Hosts and delivers this static website and provides network
                security/DDoS protection. See the{" "}
                <a
                  href="https://www.cloudflare.com/privacypolicy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0071E3] hover:underline"
                >
                  Cloudflare Privacy Policy
                </a>
                .
              </li>
              <li>
                <strong className="text-[#1D1D1F]">Web3Forms:</strong> Receives
                submissions from the enquiry form over HTTPS and forwards them
                to our email inbox. Web3Forms encrypts data in transit and at
                rest and states that it does not sell or share submission data
                with third parties. See the{" "}
                <a
                  href="https://web3forms.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0071E3] hover:underline"
                >
                  Web3Forms Privacy Policy
                </a>
                .
              </li>
              <li>
                <strong className="text-[#1D1D1F]">
                  Email &amp; messaging platforms:
                </strong>{" "}
                Enquiries forwarded to our inbox ({SITE_CONFIG.email}) are
                processed by Google Workspace / Gmail. If you click a WhatsApp
                link, your phone number, profile name, and message contents are
                transmitted to WhatsApp and governed by the{" "}
                <a
                  href="https://www.whatsapp.com/legal/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0071E3] hover:underline"
                >
                  WhatsApp Privacy Policy
                </a>
                .
              </li>
              <li>
                <strong className="text-[#1D1D1F]">
                  Legal disclosures:
                </strong>{" "}
                We may disclose information if required by applicable law, court
                order, or lawful regulatory request.
              </li>
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-[#6E6E73]">
              Because our hosting, form processing, email, and analytics
              providers operate global servers, information may be processed
              outside Sri Lanka (including in the United States, the EU/EEA, or
              other regions where these providers maintain infrastructure).
            </p>
          </section>

          {/* 6. Retention & security */}
          <section id="retention-security" className="scroll-mt-24">
            <h2 className="font-editorial text-2xl font-bold text-[#1D1D1F]">
              6. Data retention &amp; security
            </h2>
            <p className="mt-3 text-base leading-[1.65] text-[#6E6E73]">
              We keep personal information only as long as reasonably necessary
              for the purpose it was collected:
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-[1.6] text-[#6E6E73]">
              <li>
                <strong className="text-[#1D1D1F]">
                  Form submissions via Web3Forms:
                </strong>{" "}
                Stored by Web3Forms for up to 3 years (1,095 days) by default
                unless shortened in form settings or deleted earlier upon
                request.
              </li>
              <li>
                <strong className="text-[#1D1D1F]">
                  Email &amp; WhatsApp enquiries:
                </strong>{" "}
                Retained for as long as needed to respond, follow up, or manage
                an active or prospective client relationship, and typically
                reviewed and removed once no longer relevant (unless longer
                retention is needed for invoicing, tax, or legal records).
              </li>
              <li>
                <strong className="text-[#1D1D1F]">Security measures:</strong>{" "}
                This site is served over HTTPS/TLS via Cloudflare, form
                submissions are transmitted over encrypted connections, and
                access to enquiry inboxes is restricted to authorised personnel.
                No online transmission is completely immune from risk, so please
                share confidential business records only after we agree on a
                working engagement.
              </li>
            </ul>
          </section>

          {/* 7. Your rights & opt-out choices */}
          <section id="your-rights" className="scroll-mt-24">
            <h2 className="font-editorial text-2xl font-bold text-[#1D1D1F]">
              7. Your privacy rights &amp; opt-out choices
            </h2>
            <p className="mt-3 text-base leading-[1.65] text-[#6E6E73]">
              Depending on where you live (including Sri Lanka, the EU/EEA, the
              UK, Australia, Canada, or California), you may request to:
            </p>
            <ul className="mt-4 list-disc space-y-1.5 pl-5 text-base leading-[1.6] text-[#6E6E73]">
              <li>Access a copy of the personal data we hold about you.</li>
              <li>Correct inaccurate or outdated contact details.</li>
              <li>
                Delete your enquiry data (subject to legal record-keeping
                obligations).
              </li>
              <li>
                Withdraw consent or object to processing for marketing or
                analytics purposes.
              </li>
            </ul>
            <p className="mt-4 text-base leading-[1.65] text-[#6E6E73]">
              To exercise any of these rights, email{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}?subject=Privacy%20Request`}
                className="font-medium text-[#0071E3] hover:underline"
              >
                {SITE_CONFIG.email}
              </a>{" "}
              with the subject &ldquo;Privacy Request&rdquo;. You can also
              manage advertising and tracking preferences directly at:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#6E6E73]">
              <li>
                <a
                  href="https://myadcenter.google.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#0071E3] hover:underline"
                >
                  Google My Ad Center
                </a>{" "}
                — turn off or adjust personalised Google ads.
              </li>
              <li>
                <a
                  href="https://tools.google.com/dlpage/gaoptout"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#0071E3] hover:underline"
                >
                  Google Analytics Opt-out Browser Add-on
                </a>{" "}
                — prevent visit activity from being shared with Google
                Analytics.
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/psettings/guest-controls/retargeting-opt-out"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#0071E3] hover:underline"
                >
                  LinkedIn Retargeting Opt-out
                </a>{" "}
                and{" "}
                <a
                  href="https://www.linkedin.com/psettings/advertising"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#0071E3] hover:underline"
                >
                  LinkedIn Ad Settings
                </a>
                .
              </li>
              <li>
                Browser settings — clear or block cookies at any time directly
                within Chrome, Safari, Firefox, or Edge.
              </li>
            </ul>
          </section>

          {/* 8. External links, automated decisions & children */}
          <section id="automated-external" className="scroll-mt-24">
            <h2 className="font-editorial text-2xl font-bold text-[#1D1D1F]">
              8. Automated decisions, external links &amp; children
            </h2>
            <p className="mt-3 text-base leading-[1.65] text-[#6E6E73]">
              {SITE_CONFIG.brandName} does not use automated decision-making
              software to make decisions that significantly affect individuals
              without human review; every enquiry submitted through this website
              is reviewed personally by {SITE_CONFIG.founderName}.
            </p>
            <p className="mt-3 text-base leading-[1.65] text-[#6E6E73]">
              Our site links to external websites (such as client websites,
              LinkedIn, and WhatsApp). We are not responsible for the privacy
              practices or content of those third-party sites. Our services and
              website are intended for business owners and adults, not children
              under 18, and we do not knowingly collect personal information from
              minors.
            </p>
          </section>

          {/* 9. Contact & updates */}
          <section id="contact" className="scroll-mt-24">
            <h2 className="font-editorial text-2xl font-bold text-[#1D1D1F]">
              9. Updates &amp; how to contact us
            </h2>
            <p className="mt-3 text-base leading-[1.65] text-[#6E6E73]">
              We may update this Privacy Policy from time to time—for example,
              when we add new analytics or advertising tools, or as data
              protection regulations evolve (including further provisions of Sri
              Lanka&apos;s PDPA). Any updates will be published on this page
              with a revised &ldquo;Last updated&rdquo; date.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={`mailto:${SITE_CONFIG.email}?subject=Privacy%20Inquiry`}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#0071E3] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#005BB5]"
              >
                <Mail className="h-4 w-4" />
                Email Privacy Contact
              </a>
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#D2D2D7] bg-[#F5F5F7] px-6 py-3 text-sm font-semibold text-[#1D1D1F] transition-colors hover:border-[#0071E3] hover:bg-[#FFFFFF] hover:text-[#0071E3]"
              >
                <MessageCircle className="h-4 w-4 text-[#0071E3]" />
                Message on WhatsApp
              </a>
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
