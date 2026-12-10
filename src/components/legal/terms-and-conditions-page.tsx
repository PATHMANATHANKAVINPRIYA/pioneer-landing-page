import Link from "next/link";
import LegalPage, { type LegalSection } from "@/components/legal/legal-page";

// DRAFT: the previous site's Terms & Conditions page (pioneereducations.com/lp-term-conditions/)
// was empty, so these terms were drafted from information published on this website.
// Have them reviewed by a legal adviser, then set SHOW_DRAFT_NOTICE to false.
const SHOW_DRAFT_NOTICE = true;
const LAST_UPDATED = "10 December 2026";

const sections: LegalSection[] = [
  {
    id: "about-these-terms",
    heading: "About These Terms",
    body: (
      <>
        <p>
          These Terms &amp; Conditions apply to your use of this website and to applications, enrolment, and study with Pioneer International
          Campus, operated by Pioneer Education (Pvt) Ltd (&ldquo;Pioneer&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;).
        </p>
        <ul>
          <li><strong>Sri Lanka:</strong> Pioneer Education (Pvt) Ltd, Company No. PV 0022LL24, 333/1 William Gopallawa Mawatha, Kandy, Sri Lanka</li>
          <li><strong>United Kingdom:</strong> Company No. 15300573, 27 Old Gloucester Street, London, WC1N 3AX, England</li>
          <li><strong>TVEC registration:</strong> P09/0319</li>
        </ul>
        <p>By using this website or submitting an application, you agree to these terms. If you do not agree, please do not use the website or our services.</p>
      </>
    ),
  },
  {
    id: "website-use",
    heading: "Use of This Website",
    body: (
      <>
        <p>
          This website provides general information about Pioneer International Campus, our programmes, and our services. We aim to keep it
          accurate and up to date, but information may change and is provided without warranty.
        </p>
        <p>You agree not to:</p>
        <ul>
          <li>use the website for any unlawful purpose or in a way that could damage, disable, or impair it;</li>
          <li>attempt to gain unauthorised access to the website, its servers, or any connected system;</li>
          <li>submit false, misleading, or another person&rsquo;s information through our forms;</li>
          <li>send unsolicited advertising or automated submissions through our forms.</li>
        </ul>
      </>
    ),
  },
  {
    id: "programmes",
    heading: "Programmes and Qualifications",
    body: (
      <>
        <p>
          Programme details shown on this website, including titles, levels, durations, study modes, units, intakes, and availability, are a guide
          and may change. We will confirm the details of your programme when you enrol.
        </p>
        <p>
          Many qualifications are awarded by our partner universities and awarding bodies, including City University Malaysia, Daffodil
          International University (Bangladesh), QUALIFI (UK), UKCEA (UK), and Pioneer Qualifications (UK). The award, recognition, and
          progression of each qualification are subject to the rules and requirements of the relevant awarding body or university.
        </p>
        <p>We may withdraw, postpone, or change a programme if there is insufficient demand or for reasons beyond our control. If this affects you, we will tell you and discuss your options.</p>
      </>
    ),
  },
  {
    id: "applications",
    heading: "Applications and Admissions",
    body: (
      <>
        <p>
          When you apply, you confirm that the information you provide is true and complete. We may ask for supporting documents, such as
          G.C.E. O/L or A/L certificates (or equivalent), a National Identity Card or passport copy, a CV, work experience letters, and references.
        </p>
        <p>
          Our Admissions Panel considers each application on its own terms, including alternative qualifications and relevant work experience.
          Submitting an application does not guarantee a place. We may withdraw an offer or cancel an enrolment if information you provided is
          found to be false or incomplete.
        </p>
      </>
    ),
  },
  {
    id: "fees",
    heading: "Fees and Payments",
    body: (
      <>
        <p>
          Programme fees, payment plans, and any applicable discounts will be confirmed by our admissions team before you enrol. You agree to pay
          fees in full and on time, according to the payment plan agreed with us.
        </p>
        <p>
          If fees are not paid when due, we may suspend access to classes, learning materials, assessments, or results until payment is made.
          Discounts and offers, including those for partner organisations, are subject to their own eligibility conditions.
        </p>
        <p>Refund requests are handled according to the refund terms provided to you at enrolment. Please contact our admissions team for details.</p>
      </>
    ),
  },
  {
    id: "student-responsibilities",
    heading: "Student Responsibilities",
    body: (
      <>
        <p>As a student of Pioneer International Campus, you agree to:</p>
        <ul>
          <li>read, understand, and follow the Guidelines for Assignments, Project Reports and Thesis of Pioneer Education;</li>
          <li>submit only your own work and follow the academic integrity rules of Pioneer and the relevant awarding body;</li>
          <li>treat staff, fellow students, and campus facilities with respect;</li>
          <li>attend classes and meet assessment deadlines as required by your programme.</li>
        </ul>
        <p>
          Pioneer is not responsible for any consequences you experience as a result of not following these guidelines. Serious or repeated
          breaches may lead to disciplinary action, including suspension or withdrawal from your programme.
        </p>
      </>
    ),
  },
  {
    id: "lms",
    heading: "Learning Management System (LMS) Accounts",
    body: (
      <p>
        If you are given access to our Learning Management System, keep your login details confidential and do not share your account. You are
        responsible for activity under your account. Tell us immediately if you believe your account has been used without your permission.
      </p>
    ),
  },
  {
    id: "intellectual-property",
    heading: "Intellectual Property",
    body: (
      <p>
        The content of this website and our course materials, including text, images, logos, and learning resources, belong to Pioneer or its
        licensors and partners. You may view and use them for your own personal study only. You may not copy, distribute, sell, or publish them
        without our written permission.
      </p>
    ),
  },
  {
    id: "third-party-links",
    heading: "Third-Party Websites",
    body: (
      <p>
        This website may link to other websites, such as partner universities, awarding bodies, maps, and our LMS. We are not responsible for the
        content, availability, or privacy practices of websites we do not control.
      </p>
    ),
  },
  {
    id: "liability",
    heading: "Limitation of Liability",
    body: (
      <p>
        To the extent permitted by law, Pioneer is not liable for any indirect or consequential loss arising from your use of this website or
        reliance on its content. Nothing in these terms limits any liability that cannot be limited or excluded by law.
      </p>
    ),
  },
  {
    id: "privacy",
    heading: "Privacy",
    body: (
      <p>
        We handle your personal data as described in our <Link href="/privacy-policy">Privacy and Data Protection Policy</Link>.
      </p>
    ),
  },
  {
    id: "changes",
    heading: "Changes to These Terms",
    body: <p>We may update these terms from time to time. Changes will be posted on this page with a new &ldquo;last updated&rdquo; date.</p>,
  },
  {
    id: "governing-law",
    heading: "Governing Law",
    body: <p>These terms are governed by the laws of Sri Lanka, and any disputes are subject to the jurisdiction of the courts of Sri Lanka.</p>,
  },
  {
    id: "contact",
    heading: "Contact Us",
    body: (
      <>
        <p>If you have questions about these terms, please contact:</p>
        <ul>
          <li><strong>Pioneer International Campus</strong></li>
          <li>333/1 William Gopallawa Mawatha, Kandy, Sri Lanka</li>
          <li><a href="tel:+94777784784">+94 77 778 4784</a></li>
          <li><a href="mailto:info@pioneereducations.com">info@pioneereducations.com</a></li>
        </ul>
      </>
    ),
  },
];

export default function TermsAndConditionsPage() {
  return (
    <LegalPage
      kicker="Terms"
      title="Terms & Conditions"
      intro={<p className="m-0">The terms that apply when you use this website and apply to or study with Pioneer International Campus.</p>}
      lastUpdated={LAST_UPDATED}
      notice={
        SHOW_DRAFT_NOTICE ? (
          <>
            <strong>Draft:</strong> these terms are awaiting legal review and may change.
          </>
        ) : undefined
      }
      sections={sections}
    />
  );
}
