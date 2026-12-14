import { useEffect, type ReactNode } from 'react'
import { BookOpen, FileText, ShieldCheck } from 'lucide-react'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'

const brand = '\u1ECCJ\u00C0 AI'

function InformationPage({
  activePage,
  title,
  description,
  icon,
  children,
}: {
  activePage: 'documentation' | 'privacy' | 'terms'
  title: string
  description: string
  icon: ReactNode
  children: ReactNode
}) {
  useEffect(() => {
    document.title = `${title} | ${brand}`
  }, [title])

  return <div className={`min-h-screen bg-gray-50 text-gray-900 information-page-${activePage}`}>
    <SiteHeader activePage={activePage} />
    <main>
      <section className="information-hero">
        <div className="page-container">
          <div className="information-hero-icon">{icon}</div>
          <p className="information-eyebrow">{brand}</p>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </section>
      <div className="page-container information-content">{children}</div>
    </main>
    <SiteFooter />
  </div>
}

export function DocumentationPage() {
  return <InformationPage activePage="documentation" title="ỌJÀ AI Documentation" description="A practical guide to discovering, publishing, and managing AI models and datasets on the ỌJÀ AI marketplace." icon={<BookOpen aria-hidden="true" />}>
    <div className="information-doc-layout">
      <aside className="information-sidebar">
        <p className="information-sidebar-title">Documentation</p>
        <nav className="information-toc" aria-label="Documentation contents">
          <a href="#getting-started">Getting started</a>
          <a href="#publish">Publish a model or dataset</a>
          <a href="#metadata">Metadata and provenance</a>
          <a href="#versions">Versions and visibility</a>
          <a href="#files">File checks and downloads</a>
          <a href="#discussions">Repository discussions</a>
        </nav>
      </aside>
      <article className="information-doc-sections">
        <section id="getting-started" className="information-doc-section">
          <h2>Getting started</h2>
          <p>Anyone can browse public models and datasets. Create an account and verify your email before contributing. You can also sign in with a configured Google or GitHub account.</p>
          <p>Use <a href="/models">Oja Models</a> or <a href="/datasets">Oja Datasets</a> to browse public releases. Open a repository to review its description, version, metadata, files, and discussion.</p>
        </section>
        <section id="publish" className="information-doc-section">
          <h2>Publish a model or dataset</h2>
          <ol>
            <li>Sign in and open the dashboard, then choose the model or dataset contribution flow.</li>
            <li>Enter a repository name, description, license, and the required resource-specific metadata.</li>
            <li>Upload the files for a release. Keep files and metadata consistent, and do not upload material you do not have the right to share.</li>
            <li>Save the metadata, complete the required validation steps, and publish the release when the publish control becomes available.</li>
          </ol>
          <p>A saved draft is not automatically a published release. Check the release status and validation messages if publishing is unavailable.</p>
        </section>
        <section id="metadata" className="information-doc-section">
          <h2>Metadata and provenance</h2>
          <p>Model metadata describes the model, such as its task, framework, intended use, limitations, and source. Dataset metadata describes the data, including modality, source, collection context, intended use, and any train, validation, or test splits.</p>
          <p>Record upstream source URLs or release identifiers when applicable. Add enough provenance for others to understand where the artifact came from and how it relates to the version being published. Use the JSON examples in the project’s <code>schema</code> folder as starting points; adapt them to the actual artifact rather than copying placeholder values.</p>
        </section>
        <section id="versions" className="information-doc-section">
          <h2>Versions and visibility</h2>
          <p>Each published release is associated with its repository and version metadata. Publish a new release when the artifact or its supporting documentation changes materially, so users can identify the exact version they use.</p>
          <p>Private repositories are limited to their owner and authorized platform operations. Public repositories and their published files can be viewed and downloaded without signing in. Changing visibility affects future access; it cannot retract copies already downloaded by others.</p>
        </section>
        <section id="files" className="information-doc-section">
          <h2>File checks and downloads</h2>
          <p>Uploads are checked for integrity and supported formats. In production, the upload pipeline is configured to use ClamAV malware scanning. A clean scan is one security check, not a guarantee that a file is safe or scientifically valid.</p>
          <p>Download counts reflect completed artifact streams, not merely clicks. Do not include secrets, credentials, or personal information in public files or repository metadata.</p>
        </section>
        <section id="discussions" className="information-doc-section">
          <h2>Repository discussions</h2>
          <p>Signed-in users can ask questions and reply in a repository’s discussion area. Keep discussion focused on the resource, do not post private information, and report content that appears abusive, unlawful, or unsafe. ỌJÀ AI administrators may moderate or remove content under the platform rules.</p>
          <p>For help, use the <a href="/contact">contact page</a>. For account or data concerns, write to <a href="mailto:oja.ai@mailab.io">oja.ai@mailab.io</a>.</p>
        </section>
      </article>
    </div>
  </InformationPage>
}

export function PrivacyPolicyPage() {
  return <InformationPage activePage="privacy" title="Privacy Policy" description={`How MAI Lab handles information when you use ${brand}.`} icon={<ShieldCheck aria-hidden="true" />}>
    <article className="information-article information-policy">
      <p className="information-updated">Draft for review · Prepared December 14, 2026</p>
      <p>This draft is intended for a Nigeria-based service with users in other countries. The Nigeria Data Protection Act 2023 may apply to processing connected with Nigeria. The final notice must identify the responsible legal entity, explain its actual processing and retention, and be checked against the laws that apply to the operator and users. See the <a href="https://ndpc.gov.ng/wp-content/uploads/2024/03/Nigeria_Data_Protection_Act_2023.pdf" target="_blank" rel="noreferrer">Nigeria Data Protection Act 2023</a>.</p>

      <h2>1. Who is responsible</h2>
      <p>The service is operated by MAI Lab (“we”, “us”, or “our”). <strong>Operator’s full legal name and business address: to be confirmed before publication.</strong> For privacy questions or requests, contact <a href="mailto:oja.ai@mailab.io">oja.ai@mailab.io</a>.</p>

      <h2>2. Information we handle</h2>
      <ul>
        <li><strong>Account and sign-in information:</strong> email address, username, password credential (stored as a hash), and information returned by Google or GitHub if you choose social sign-in. The current application does not request or store provider access tokens.</li>
        <li><strong>Content you submit:</strong> repository names, descriptions, licenses, metadata, provenance, uploaded model and dataset files, release records, and discussion posts.</li>
        <li><strong>Messages:</strong> information you include in a contact request, such as your name, email address, topic, and message.</li>
        <li><strong>Service and security information:</strong> session and CSRF cookies, and technical records generated by the application or its hosting and security systems. The exact logs and retention depend on the production configuration and must be confirmed by the operator.</li>
      </ul>

      <h2>3. Why we use information</h2>
      <p>We use information to create and secure accounts; authenticate users; receive, validate, version, store, and display repositories; provide public downloads when a repository is public; support repository discussions and moderation; respond to messages; prevent abuse and investigate security issues; and meet legal obligations. The operator should confirm and document the lawful basis that applies to each purpose before publication.</p>

      <h2>4. Public and private repositories</h2>
      <p>When you publish a repository publicly, its published content and associated metadata are available to visitors and may be indexed, copied, or redistributed by others. Private repositories are not intended for public browsing, but authorized personnel and service providers may process them to operate and protect the platform. Avoid uploading personal, confidential, or sensitive information unless you have the authority and a lawful basis to do so.</p>

      <h2>5. Service providers and sharing</h2>
      <p>We may use providers for hosting, database and file storage, email delivery, authentication, and malware scanning. Google and GitHub process information when you use their sign-in services. <strong>The production providers, their locations, and relevant transfer safeguards must be listed by the operator before this policy is finalized.</strong> We do not sell personal information. We may disclose information where required by law or when reasonably necessary to protect people, the service, and legal rights.</p>

      <h2>6. Retention</h2>
      <p>We keep information for as long as needed to provide the service, maintain published releases and repository provenance, address disputes, protect security, and meet legal obligations. Backups and operational records may persist for a limited period after deletion. <strong>Specific retention periods and the account-deletion process are not yet confirmed and must be added before publication.</strong></p>

      <h2>7. Your choices and rights</h2>
      <p>Depending on applicable law, you may have rights to request access to or correction, deletion, restriction, or portability of personal data; object to certain processing; or withdraw consent where processing relies on consent. You may also lodge a complaint with the Nigeria Data Protection Commission or the authority in your jurisdiction. Contact <a href="mailto:oja.ai@mailab.io">oja.ai@mailab.io</a> to make a request. We may need to verify your identity and will respond as required by applicable law.</p>

      <h2>8. Security and international use</h2>
      <p>We use technical and organizational safeguards designed to protect information, including protected account credentials, access controls, and file validation. No online service can promise absolute security. Because the platform serves users globally, information may be processed in countries other than your own; the operator must document applicable transfer protections and provider locations.</p>

      <h2>9. Children</h2>
      <p>The platform is intended for people able to create and manage their own accounts. The operator must confirm the minimum account age and any rules for younger users before this notice is finalized. Please contact us if you believe a child has provided personal information without appropriate authorization.</p>

      <h2>10. Changes</h2>
      <p>We will update this notice when our practices or legal obligations change. The final version should show its effective date and explain how material changes will be communicated.</p>
    </article>
  </InformationPage>
}

export function TermsOfServicePage() {
  return <InformationPage activePage="terms" title="Terms of Service" description={`The rules for using ${brand} and contributing models, datasets, and discussion content.`} icon={<FileText aria-hidden="true" />}>
    <article className="information-article information-policy">
      <p className="information-updated">Draft for review · Prepared December 14, 2026</p>
      <p>These draft terms describe the intended rules for using ỌJÀ AI, operated by MAI Lab. They are not final until the operator confirms the legal entity and address, effective date, support and moderation processes, and applicable liability and governing-law language, and obtains legal review.</p>

      <h2>1. Using the platform</h2>
      <p>You may browse public repositories without an account. You must create an account and verify your email to contribute. Keep account information accurate, protect your credentials, and notify us if you suspect unauthorized account use.</p>

      <h2>2. Contributions and ownership</h2>
      <p>You keep ownership of content you submit, subject to rights you grant through the repository’s selected license. You represent that you own or have permission to upload, publish, and license the content and metadata. Do not upload files or data that infringe another person’s rights or violate applicable law.</p>
      <p>To operate the service, you grant MAI Lab a limited, non-exclusive, worldwide license to host, reproduce, validate, display, and distribute your content as needed to provide the platform and according to the visibility and license you select. For public repositories, this includes making the published files and metadata available for public viewing and download. This operational license does not replace or expand the license you choose for downstream users.</p>

      <h2>3. Responsible data sharing</h2>
      <p>You are responsible for checking dataset rights, consent, provenance, privacy risks, and any restrictions before upload. Do not publish personal, confidential, or sensitive data unless you have a lawful basis and all required permissions and safeguards. Clearly document known limitations, intended uses, and risks.</p>

      <h2>4. Prohibited use</h2>
      <p>Do not use the platform to break the law, infringe rights, distribute malware, evade security controls, harass or threaten others, misrepresent a model or dataset, or interfere with the service. Do not use another person’s account or attempt to access private repositories without authorization.</p>

      <h2>5. Publication, downloads, and moderation</h2>
      <p>You choose whether a repository is public or private and are responsible for reviewing the release before publication. Public content can be copied or retained by users who download it; changing visibility later cannot retrieve those copies. We may reject, restrict, or remove content and may suspend accounts when reasonably necessary to protect users, enforce these terms, or comply with law. Where appropriate, we may provide notice and an opportunity to appeal.</p>

      <h2>6. File checks and availability</h2>
      <p>We run integrity, format, and malware checks on uploaded artifacts. These checks reduce risk but do not guarantee that a file is safe, accurate, complete, or suitable for a particular purpose. The service may change, be interrupted, or become unavailable. Keep your own copies of important materials.</p>

      <h2>7. Third-party services and content</h2>
      <p>Sign-in providers and external links are governed by their own terms and privacy notices. Repository content is provided by its contributors, not endorsed by MAI Lab merely because it is hosted on ỌJÀ AI.</p>

      <h2>8. Disclaimers and liability</h2>
      <p>The platform and user-contributed content are provided subject to applicable law. We do not guarantee that a model or dataset is accurate, safe, available, or appropriate for a particular use. Nothing in these terms excludes a consumer right or liability that cannot lawfully be excluded. Any further limitation of liability must be reviewed and completed by counsel for the operator’s jurisdiction.</p>

      <h2>9. Suspension and termination</h2>
      <p>You may stop using the platform and request account deletion by contacting <a href="mailto:oja.ai@mailab.io">oja.ai@mailab.io</a>. We may suspend or terminate access for serious or repeated violations, security reasons, or legal requirements. The operator must document how account deletion affects repositories, published releases, discussions, and backups before these terms are finalized.</p>

      <h2>10. Governing law and changes</h2>
      <p>These terms are intended to be governed by the laws of the Federal Republic of Nigeria, subject to any mandatory protections that apply where you live. The appropriate venue and dispute process must be confirmed by legal counsel. We will publish changes here with an updated effective date.</p>

      <h2>11. Contact</h2>
      <p>Questions about these terms can be sent to <a href="mailto:oja.ai@mailab.io">oja.ai@mailab.io</a>. The operator’s full legal name and business address must be added before this draft is adopted.</p>
    </article>
  </InformationPage>
}
