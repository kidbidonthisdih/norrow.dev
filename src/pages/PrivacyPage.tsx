import { LegalDoc, type LegalSection } from '../components/LegalDoc'

const sections: LegalSection[] = [
  {
    id: 'overview',
    title: '1. Overview',
    body: (
      <>
        <p>
          This Privacy Policy explains how Norrow (&quot;Norrow,&quot; &quot;we,&quot; &quot;us,&quot; or
          &quot;our&quot;) collects, uses, discloses, and protects personal information when you use
          norrow.dev, our AI app-building platform, related websites, APIs, and services
          (collectively, the &quot;Services&quot;).
        </p>
        <p>
          By using the Services, you agree to this Policy. If you do not agree, do not use the
          Services.
        </p>
      </>
    ),
  },
  {
    id: 'controller',
    title: '2. Who we are',
    body: (
      <>
        <p>
          For personal data processed in connection with the Services, Norrow is the data
          controller unless we process data on behalf of a customer under a Data Processing
          Agreement, in which case we act as a processor.
        </p>
        <p>
          Contact: <a href="mailto:privacy@norrow.dev">privacy@norrow.dev</a> · Legal:{' '}
          <a href="mailto:legal@norrow.dev">legal@norrow.dev</a>
        </p>
      </>
    ),
  },
  {
    id: 'collect',
    title: '3. Information we collect',
    body: (
      <>
        <p>We collect information in the following categories:</p>
        <ul>
          <li>
            <strong>Account data:</strong> name, email address, password or SSO identifiers,
            organization/team membership, billing contact details.
          </li>
          <li>
            <strong>Payment data:</strong> processed by our payment providers (e.g., card brand,
            last four digits, billing address). We do not store full card numbers.
          </li>
          <li>
            <strong>Usage &amp; device data:</strong> IP address, browser type, device identifiers,
            pages viewed, referring URLs, approximate location, and diagnostic logs.
          </li>
          <li>
            <strong>Content you provide:</strong> prompts, uploads (including Figma/GitHub imports),
            generated code, project files, chat history, and feedback.
          </li>
          <li>
            <strong>Communications:</strong> support tickets, emails, and survey responses.
          </li>
          <li>
            <strong>Cookies &amp; similar tech:</strong> as described in our Cookie Policy.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'use',
    title: '4. How we use information',
    body: (
      <>
        <p>We use personal information to:</p>
        <ul>
          <li>Provide, operate, secure, and improve the Services</li>
          <li>Generate and host projects based on your prompts and imports</li>
          <li>Authenticate users, manage subscriptions, and process payments</li>
          <li>Prevent fraud, abuse, and security incidents</li>
          <li>Send service notices, product updates, and (with consent where required) marketing</li>
          <li>Comply with law and enforce our Terms, EULA, and policies</li>
          <li>
            Improve models and product quality using de-identified or aggregated data where permitted;
            we do not use Customer Content to train foundation models for other customers without a
            separate agreement or documented opt-in
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'legal-bases',
    title: '5. Legal bases (EEA/UK)',
    body: (
      <>
        <p>Where GDPR/UK GDPR applies, we rely on:</p>
        <ul>
          <li>
            <strong>Contract:</strong> to provide the Services you request
          </li>
          <li>
            <strong>Legitimate interests:</strong> security, product improvement, and fraud prevention
          </li>
          <li>
            <strong>Consent:</strong> where required (e.g., certain cookies/marketing)
          </li>
          <li>
            <strong>Legal obligation:</strong> tax, accounting, and regulatory requirements
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'sharing',
    title: '6. How we share information',
    body: (
      <>
        <p>We may share information with:</p>
        <ul>
          <li>Cloud hosting, analytics, payment, email, and customer-support vendors</li>
          <li>AI model providers that process prompts/content solely to deliver the Services</li>
          <li>Team admins and collaborators you invite to projects</li>
          <li>Professional advisors and authorities when legally required</li>
          <li>Successors in connection with a merger, acquisition, or asset sale</li>
        </ul>
        <p>We do not sell personal information as defined by the CCPA/CPRA.</p>
      </>
    ),
  },
  {
    id: 'international',
    title: '7. International transfers',
    body: (
      <p>
        We may process data in the United States and other countries. Where required, we use
        appropriate safeguards such as Standard Contractual Clauses and transfer impact assessments.
      </p>
    ),
  },
  {
    id: 'retention',
    title: '8. Retention',
    body: (
      <p>
        We retain personal information for as long as your account is active and as needed to provide
        the Services, resolve disputes, enforce agreements, and meet legal obligations. You may
        request deletion of account data subject to lawful exceptions.
      </p>
    ),
  },
  {
    id: 'security',
    title: '9. Security',
    body: (
      <p>
        We implement administrative, technical, and organizational measures designed to protect
        personal information, including encryption in transit, access controls, and monitoring. No
        method of transmission or storage is 100% secure. See our Security page for more detail.
      </p>
    ),
  },
  {
    id: 'rights',
    title: '10. Your rights',
    body: (
      <>
        <p>Depending on your location, you may have rights to:</p>
        <ul>
          <li>Access, correct, or delete personal information</li>
          <li>Port data or restrict/object to certain processing</li>
          <li>Withdraw consent where processing is consent-based</li>
          <li>Appeal or lodge a complaint with a supervisory authority</li>
        </ul>
        <p>
          To exercise rights, email <a href="mailto:privacy@norrow.dev">privacy@norrow.dev</a>. We
          may verify your identity before fulfilling a request.
        </p>
      </>
    ),
  },
  {
    id: 'children',
    title: '11. Children',
    body: (
      <p>
        The Services are not directed to children under 16 (or the age of digital consent in your
        jurisdiction). We do not knowingly collect personal information from children. If you believe
        we have, contact us and we will take appropriate steps.
      </p>
    ),
  },
  {
    id: 'changes',
    title: '12. Changes',
    body: (
      <p>
        We may update this Policy from time to time. Material changes will be posted on this page
        with an updated &quot;Last updated&quot; date. Continued use after changes become effective
        constitutes acceptance of the revised Policy.
      </p>
    ),
  },
]

export function PrivacyPage() {
  return (
    <LegalDoc
      title="Privacy Policy"
      updated="August 6, 2026"
      summary="How Norrow collects, uses, and protects personal information when you use our AI building platform."
      sections={sections}
    />
  )
}
