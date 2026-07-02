import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How The Tribe Inn collects, uses and protects your personal information.",
  alternates: { canonical: "/privacy-policy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="Replace with publication date"
      intro={`At ${siteConfig.name}, we respect your privacy and are committed to protecting the personal information you share with us. This policy explains what we collect, why we collect it, and the choices you have. By using our website or making an enquiry, you agree to the practices described below.`}
      sections={[
        {
          heading: "Information We Collect",
          body: [
            "We may collect information you provide directly to us — such as your name, email address, phone number, travel dates and any details included in a booking enquiry or message.",
            "We may also automatically collect limited technical information when you visit our website, such as your browser type, device, and pages viewed, through cookies and similar technologies.",
          ],
        },
        {
          heading: "How We Use Your Information",
          body: [
            "We use the information you provide to respond to enquiries, manage bookings and reservations, personalise your experience, and communicate important details about your stay or chosen experiences.",
            "With your consent, we may occasionally send you updates, offers or seasonal news. You can opt out at any time.",
          ],
        },
        {
          heading: "Cookies",
          body: [
            "Our website may use cookies to remember your preferences and understand how the site is used, helping us improve it. You can control or disable cookies through your browser settings, though some features may not function as intended.",
          ],
        },
        {
          heading: "Sharing Your Information",
          body: [
            "We do not sell your personal information. We may share it with trusted service providers who help us operate our business (for example, payment or communication tools), only to the extent necessary and under appropriate safeguards.",
            "We may disclose information where required by law or to protect the rights, safety and property of our guests, staff or business.",
          ],
        },
        {
          heading: "Data Security & Retention",
          body: [
            "We take reasonable measures to protect your personal information against loss, misuse and unauthorised access. We retain your information only for as long as necessary to fulfil the purposes described in this policy or as required by law.",
          ],
        },
        {
          heading: "Your Rights",
          body: [
            "You may request access to, correction of, or deletion of your personal information, subject to applicable law. To make a request, please contact us using the details below.",
          ],
        },
        {
          heading: "Contact Us",
          body: [
            `If you have questions about this Privacy Policy or how your information is handled, please contact us at ${siteConfig.contact.email} or by phone at ${siteConfig.contact.primaryPhone}.`,
            siteConfig.location.fullAddress,
          ],
        },
      ]}
    />
  );
}
