import { Link } from 'react-router-dom'
import { LegalDoc, type LegalSection } from '../components/LegalDoc'

const sections: LegalSection[] = [
  {
    id: 'intro',
    title: '1. Introduction',
    body: (
      <p>
        This End User License Agreement (&quot;EULA&quot;) is a legal agreement between you and
        Norrow governing your license to use the Norrow client software, web application, SDKs,
        CLI tools, and related documentation (the &quot;Software&quot;). By installing or using the
        Software, you accept this EULA together with our <Link to="/terms">Terms of Service</Link>.
      </p>
    ),
  },
  {
    id: 'license',
    title: '2. License grant',
    body: (
      <>
        <p>
          Subject to this EULA and your subscription plan, Norrow grants you a limited,
          non-exclusive, non-transferable, revocable, non-sublicensable license to access and use
          the Software solely for your internal business or personal projects in accordance with the
          documentation and applicable plan limits.
        </p>
        <p>Enterprise customers may receive additional rights under a separate written agreement.</p>
      </>
    ),
  },
  {
    id: 'restrictions',
    title: '3. License restrictions',
    body: (
      <>
        <p>Except as expressly permitted by law or open-source licenses bundled with the Software, you may not:</p>
        <ul>
          <li>Copy, modify, or create derivative works of the Software</li>
          <li>Reverse engineer, decompile, or attempt to extract source code</li>
          <li>Rent, lease, sell, sublicense, or provide the Software as a competing hosted service</li>
          <li>Remove proprietary notices or circumvent technical protections</li>
          <li>Use the Software to develop a competing AI app builder using Norrow&apos;s proprietary models or UI</li>
          <li>Use the Software in high-risk environments where failure could cause death, injury, or severe damage without independent human review</li>
        </ul>
      </>
    ),
  },
  {
    id: 'oss',
    title: '4. Open-source components',
    body: (
      <p>
        The Software may include third-party open-source components licensed under separate terms.
        Those terms govern the applicable components and prevail to the extent of conflict for those
        components only. Notices are available upon request at{' '}
        <a href="mailto:legal@norrow.dev">legal@norrow.dev</a>.
      </p>
    ),
  },
  {
    id: 'generated',
    title: '5. Generated projects',
    body: (
      <p>
        Code and assets generated for you using the Software are licensed to you as described in the
        Terms of Service. This EULA does not transfer ownership of Norrow&apos;s Software, models,
        prompts infrastructure, or trademarks.
      </p>
    ),
  },
  {
    id: 'updates',
    title: '6. Updates & versions',
    body: (
      <p>
        We may provide updates, patches, or new versions. Updates may be required to continue using
        the Services. Some features may depend on an active internet connection and a valid
        subscription.
      </p>
    ),
  },
  {
    id: 'support',
    title: '7. Support',
    body: (
      <p>
        Support levels depend on your plan. Free plans receive community/docs support; paid and
        Enterprise plans may include prioritized support as described at checkout or in an order
        form.
      </p>
    ),
  },
  {
    id: 'termination',
    title: '8. Term & termination',
    body: (
      <p>
        This EULA remains in effect until terminated. It terminates automatically if you breach it or
        your account is closed. Upon termination you must cease use of the Software and destroy
        copies in your possession, except Customer Content you own under the Terms.
      </p>
    ),
  },
  {
    id: 'export',
    title: '9. Export compliance',
    body: (
      <p>
        You must comply with applicable export control and sanctions laws. You represent that you are
        not located in a sanctioned jurisdiction or on a denied-party list.
      </p>
    ),
  },
  {
    id: 'warranty',
    title: '10. Disclaimer & liability',
    body: (
      <p>
        THE SOFTWARE IS LICENSED &quot;AS IS.&quot; DISCLAIMERS AND LIABILITY LIMITS IN THE TERMS OF
        SERVICE APPLY TO THIS EULA. SOME JURISDICTIONS DO NOT ALLOW CERTAIN LIMITATIONS; IN THOSE
        CASES LIMITS APPLY TO THE MAXIMUM EXTENT PERMITTED.
      </p>
    ),
  },
  {
    id: 'contact',
    title: '11. Contact',
    body: (
      <p>
        Licensing questions: <a href="mailto:legal@norrow.dev">legal@norrow.dev</a>
      </p>
    ),
  },
]

export function EulaPage() {
  return (
    <LegalDoc
      title="End User License Agreement"
      updated="August 6, 2026"
      summary="Your license to use Norrow software, including restrictions, updates, and termination."
      sections={sections}
    />
  )
}
