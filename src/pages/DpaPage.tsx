import { Link } from 'react-router-dom'
import { LegalDoc, type LegalSection } from '../components/LegalDoc'

const sections: LegalSection[] = [
  {
    id: 'parties',
    title: '1. Parties & roles',
    body: (
      <>
        <p>
          This Data Processing Agreement (&quot;DPA&quot;) forms part of the agreement between the
          customer (&quot;Controller&quot;) and Norrow (&quot;Processor&quot;) for processing of
          personal data in connection with the Services.
        </p>
        <p>
          Where Norrow determines purposes and means of processing (e.g., account data for billing),
          Norrow acts as an independent controller under the Privacy Policy—not under this DPA.
        </p>
      </>
    ),
  },
  {
    id: 'scope',
    title: '2. Scope & duration',
    body: (
      <p>
        Processor will process Customer Personal Data only to provide the Services for the term of
        the customer agreement, plus any post-termination retention period required for deletion or
        legal compliance.
      </p>
    ),
  },
  {
    id: 'instructions',
    title: '3. Processing instructions',
    body: (
      <>
        <p>
          Processor shall process Customer Personal Data only on documented instructions from
          Controller, including via configuration of the Services, unless required by law. Controller
          is responsible for the lawfulness of instructions and the accuracy of data submitted.
        </p>
      </>
    ),
  },
  {
    id: 'confidentiality',
    title: '4. Confidentiality',
    body: (
      <p>
        Processor ensures personnel authorized to process Customer Personal Data are bound by
        confidentiality obligations and receive appropriate privacy/security training.
      </p>
    ),
  },
  {
    id: 'security',
    title: '5. Security measures',
    body: (
      <>
        <p>Processor implements measures appropriate to risk, including:</p>
        <ul>
          <li>Encryption in transit (TLS) and encryption at rest for primary datastores</li>
          <li>Access control, least privilege, and authentication controls</li>
          <li>Logging, monitoring, and vulnerability management</li>
          <li>Backup and incident response procedures</li>
        </ul>
        <p>
          Additional detail is described on our <Link to="/security">Security</Link> page.
        </p>
      </>
    ),
  },
  {
    id: 'subprocessors',
    title: '6. Subprocessors',
    body: (
      <>
        <p>
          Controller authorizes Processor to engage subprocessors to deliver the Services. Processor
          will impose data-protection obligations no less protective than this DPA and remains
          responsible for subprocessors&apos; performance.
        </p>
        <p>
          A current subprocessor list is available on request at{' '}
          <a href="mailto:privacy@norrow.dev">privacy@norrow.dev</a>. Material changes will be
          notified where required by law or contract.
        </p>
      </>
    ),
  },
  {
    id: 'rights',
    title: '7. Data subject rights',
    body: (
      <p>
        Taking into account the nature of processing, Processor will assist Controller with
        responding to data subject requests by providing self-serve tools where available and
        reasonable cooperation for requests Controller cannot fulfill alone.
      </p>
    ),
  },
  {
    id: 'breach',
    title: '8. Personal data breaches',
    body: (
      <p>
        Processor will notify Controller without undue delay after becoming aware of a personal data
        breach affecting Customer Personal Data, and will provide information reasonably required for
        Controller to meet its notification obligations.
      </p>
    ),
  },
  {
    id: 'transfers',
    title: '9. International transfers',
    body: (
      <p>
        Where Customer Personal Data is transferred internationally, Processor will ensure an
        appropriate transfer mechanism (such as SCCs) is in place as required by applicable law.
      </p>
    ),
  },
  {
    id: 'deletion',
    title: '10. Return & deletion',
    body: (
      <p>
        Upon termination, Processor will delete or return Customer Personal Data in accordance with
        product capabilities and Controller&apos;s election, except where retention is required by
        law. Residual encrypted backups are deleted on the backup rotation schedule.
      </p>
    ),
  },
  {
    id: 'audit',
    title: '11. Audits',
    body: (
      <p>
        Upon reasonable written request (no more than once annually, unless a breach or regulator
        requires otherwise), Processor will provide information reasonably necessary to demonstrate
        compliance, which may include security summaries or third-party reports under NDA.
      </p>
    ),
  },
  {
    id: 'contact',
    title: '12. Contact',
    body: (
      <p>
        Privacy / DPA inquiries: <a href="mailto:privacy@norrow.dev">privacy@norrow.dev</a>
      </p>
    ),
  },
]

export function DpaPage() {
  return (
    <LegalDoc
      title="Data Processing Agreement"
      updated="August 6, 2026"
      summary="How Norrow processes customer personal data as a processor under GDPR and similar laws."
      sections={sections}
    />
  )
}
