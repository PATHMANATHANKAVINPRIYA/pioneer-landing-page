import Link from "next/link";
import LegalPage, { type LegalSection } from "@/components/legal/legal-page";

// Content carried over from the previous site's "Privacy and Data Protection Policy"
// (pioneereducations.com/privacy/), adapted for this website.
const LAST_UPDATED = "10 December 2026";

const sections: LegalSection[] = [
  {
    id: "introduction",
    heading: "Introduction",
    body: (
      <>
        <p>
          At Pioneer Education (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;), which operates Pioneer International Campus, we are committed to
          safeguarding your privacy and protecting your personal data. This Privacy and Data Protection Policy explains how we collect, use,
          disclose, and protect information in accordance with the General Data Protection Regulation (GDPR &ndash; EU 2016/679), the UK Data
          Protection Act 2018, and applicable Sri Lankan data protection principles.
        </p>
        <p>
          By using this website or engaging with our educational and migration services, you acknowledge and agree to the terms of this policy.
        </p>
      </>
    ),
  },
  {
    id: "who-we-are",
    heading: "Who We Are (Data Controller)",
    body: (
      <>
        <p>Pioneer Education is the controller responsible for your personal data.</p>
        <ul>
          <li><strong>Organisation name:</strong> Pioneer Education (Pvt) Ltd, operating Pioneer International Campus</li>
          <li><strong>Registered address:</strong> 333/1 William Gopallawa Mawatha, Kandy, Sri Lanka</li>
          <li><strong>Email:</strong> <a href="mailto:info@pioneereducations.com">info@pioneereducations.com</a></li>
          <li><strong>Telephone:</strong> <a href="tel:+94777784784">+94 77 778 4784</a></li>
        </ul>
      </>
    ),
  },
  {
    id: "principles",
    heading: "Data Protection Principles",
    body: (
      <>
        <p>We process personal data in accordance with the following GDPR principles:</p>
        <ul>
          <li><strong>Lawfulness, fairness &amp; transparency</strong> &ndash; processing is conducted lawfully and openly.</li>
          <li><strong>Purpose limitation</strong> &ndash; data is used only for specified, legitimate purposes.</li>
          <li><strong>Data minimisation</strong> &ndash; we collect only data that is strictly necessary.</li>
          <li><strong>Accuracy</strong> &ndash; data is kept up to date and corrected when necessary.</li>
          <li><strong>Storage limitation</strong> &ndash; data is retained only for as long as needed.</li>
          <li><strong>Integrity &amp; confidentiality</strong> &ndash; data is secured against unauthorised access, loss, or alteration.</li>
          <li><strong>Accountability</strong> &ndash; we take responsibility for demonstrating compliance.</li>
        </ul>
      </>
    ),
  },
  {
    id: "data-we-collect",
    heading: "Personal Data We Collect",
    body: (
      <>
        <p>We collect and process personal data including:</p>
        <ul>
          <li>Full name, date of birth, nationality, gender, and marital status</li>
          <li>Contact details &ndash; email, telephone, and postal address</li>
          <li>Parent or guardian name and contact number (from our application form)</li>
          <li>Educational background and qualifications</li>
          <li>Passport or identification details (for migration services)</li>
          <li>Occupation and employment history (if relevant)</li>
          <li>Financial information (tuition fees, refunds, receipts)</li>
          <li>Enquiries and messages you send us through our contact and application forms</li>
          <li>Website usage data (IP address, browser type, cookies)</li>
        </ul>
        <p>We may receive data from third parties such as awarding bodies, academic partners, or government agencies when necessary.</p>
      </>
    ),
  },
  {
    id: "purpose-and-lawful-basis",
    heading: "Purpose and Lawful Basis for Processing",
    body: (
      <>
        <p>Your data is processed for the following purposes and lawful bases:</p>
        <ul>
          <li><strong>Service delivery:</strong> to provide educational and migration services (contract performance)</li>
          <li><strong>Admissions and records:</strong> to manage enrolments and communications (legitimate interest)</li>
          <li><strong>Financial management:</strong> to process payments and refunds (legal obligation)</li>
          <li><strong>Compliance:</strong> to meet visa, immigration, or regulatory requirements (legal obligation)</li>
          <li><strong>Marketing:</strong> to send promotional information with your consent (consent)</li>
          <li><strong>Analytics:</strong> to improve our website and services (legitimate interest)</li>
        </ul>
      </>
    ),
  },
  {
    id: "protection-measures",
    heading: "Data Protection Measures",
    body: (
      <>
        <p>We employ strong technical and organisational measures to protect personal data, including:</p>
        <ul>
          <li>Encrypted servers and SSL-secured web traffic</li>
          <li>Role-based access control and staff confidentiality agreements</li>
          <li>Regular data protection training for staff</li>
          <li>Secure backups and disaster recovery protocols</li>
          <li>Pseudonymisation and data minimisation practices</li>
        </ul>
        <p>We review these controls regularly to maintain a high level of data protection.</p>
      </>
    ),
  },
  {
    id: "sharing",
    heading: "Sharing and Disclosure of Personal Data",
    body: (
      <>
        <p>We may share your data with:</p>
        <ul>
          <li>Pioneer Education Group affiliates and partner campuses</li>
          <li>Awarding bodies and accreditation partners</li>
          <li>IT and cloud service providers (under GDPR-compliant contracts)</li>
          <li>Payment processors and financial institutions</li>
          <li>Immigration and government authorities (where required by law)</li>
        </ul>
        <p>All third parties are contractually obliged to keep your data confidential and secure.</p>
      </>
    ),
  },
  {
    id: "international-transfers",
    heading: "International Data Transfers",
    body: (
      <>
        <p>If we transfer your personal data outside the EEA or UK, we ensure that adequate safeguards are in place through:</p>
        <ul>
          <li>Standard Contractual Clauses (SCCs) approved by the European Commission</li>
          <li>Adequacy decisions for specific countries recognised by the EU/UK</li>
          <li>Binding data processing agreements with international partners</li>
        </ul>
      </>
    ),
  },
  {
    id: "retention",
    heading: "Data Retention",
    body: (
      <>
        <p>Your personal data will be kept only as long as necessary:</p>
        <ul>
          <li><strong>Student records</strong> &ndash; up to 7 years after completion</li>
          <li><strong>Financial data</strong> &ndash; up to 10 years (for auditing purposes)</li>
          <li><strong>Marketing information</strong> &ndash; until you withdraw consent</li>
        </ul>
        <p>After these periods, data is securely deleted or anonymised.</p>
      </>
    ),
  },
  {
    id: "your-rights",
    heading: "Your Rights Under GDPR",
    body: (
      <>
        <p>You have the right to:</p>
        <ul>
          <li>Access your personal data</li>
          <li>Request correction of inaccurate information</li>
          <li>Request erasure (&ldquo;right to be forgotten&rdquo;)</li>
          <li>Restrict or object to processing</li>
          <li>Data portability</li>
          <li>Withdraw consent at any time</li>
          <li>Lodge a complaint with a supervisory authority</li>
        </ul>
        <p>
          To exercise these rights, please email <a href="mailto:privacy@pioneereducations.com">privacy@pioneereducations.com</a> or call{" "}
          <a href="tel:+94777784784">+94 77 778 4784</a>.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    heading: "Cookies and Analytics",
    body: (
      <p>
        Our website uses cookies to improve functionality and analyse usage. You may accept or decline cookies through your browser settings.
      </p>
    ),
  },
  {
    id: "data-breaches",
    heading: "Data Breaches and Incident Response",
    body: (
      <>
        <p>In the unlikely event of a data breach:</p>
        <ul>
          <li>We will investigate and take corrective action immediately.</li>
          <li>If there is a high risk to your rights, we will notify you and the relevant authorities within 72 hours.</li>
          <li>All incidents are recorded in our Data Breach Register and reviewed for future prevention.</li>
        </ul>
      </>
    ),
  },
  {
    id: "changes",
    heading: "Changes to This Policy",
    body: (
      <p>
        We may update this Privacy and Data Protection Policy periodically. Any changes will be posted on this page and dated accordingly. Please
        also read our <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>.
      </p>
    ),
  },
  {
    id: "contact",
    heading: "Contact Us",
    body: (
      <>
        <p>If you have questions about this policy or your personal data, please contact:</p>
        <ul>
          <li><strong>Pioneer Education &ndash; Data Protection Department</strong></li>
          <li>333/1 William Gopallawa Mawatha, Kandy, Sri Lanka</li>
          <li><a href="tel:+94777784784">+94 77 778 4784</a></li>
          <li><a href="mailto:privacy@pioneereducations.com">privacy@pioneereducations.com</a></li>
        </ul>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      kicker="Privacy"
      title="Privacy and Data Protection Policy"
      intro={<p className="m-0">How Pioneer International Campus collects, uses, shares, and protects your personal data.</p>}
      lastUpdated={LAST_UPDATED}
      sections={sections}
    />
  );
}
