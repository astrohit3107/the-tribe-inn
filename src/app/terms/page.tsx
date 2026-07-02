import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The terms and conditions governing stays, experiences and bookings at The Tribe Inn.",
  alternates: { canonical: "/terms" },
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      updated="Replace with publication date"
      intro={`Welcome to ${siteConfig.name}. These terms and conditions govern your use of our website and the bookings you make with us. Please read them carefully. By making an enquiry or reservation, you agree to be bound by these terms.`}
      sections={[
        {
          heading: "Bookings & Reservations",
          body: [
            "All bookings are subject to availability and confirmation by The Tribe Inn. A reservation is considered confirmed only once you have received written confirmation from us and any required deposit has been paid.",
            "Please ensure the details you provide at the time of booking — including names, dates and guest numbers — are accurate.",
          ],
        },
        {
          heading: "Payments",
          body: [
            "Payment terms, including any deposit and balance due dates, will be communicated at the time of booking. Prices are quoted in Indian Rupees unless stated otherwise and may be subject to applicable taxes.",
          ],
        },
        {
          heading: "Cancellations & Refunds",
          body: [
            "Cancellation and refund terms will be shared with your booking confirmation and may vary by season and package. We recommend reviewing them carefully before confirming.",
            "Given our remote mountain location, we encourage guests to consider suitable travel insurance.",
          ],
        },
        {
          heading: "Expeditions & Activities",
          body: [
            "Guided experiences such as stargazing, yoga retreats and adventure expeditions are weather- and condition-dependent. For your safety, we may modify, reschedule or cancel an activity, and will do our best to offer a suitable alternative.",
            "Participation in outdoor activities carries inherent risks. Guests are responsible for disclosing relevant medical conditions and for following the guidance of our team.",
          ],
        },
        {
          heading: "Guest Conduct",
          body: [
            "We ask all guests to respect our property, our team, fellow guests, the local community and the natural environment. We reserve the right to decline service or end a stay in cases of unsafe or inappropriate conduct.",
          ],
        },
        {
          heading: "Liability",
          body: [
            "To the fullest extent permitted by law, The Tribe Inn shall not be liable for any loss, injury or damage arising from circumstances beyond our reasonable control, including weather, road conditions or acts of nature.",
          ],
        },
        {
          heading: "Website Use & Intellectual Property",
          body: [
            "All content on this website, including text, imagery and branding, is the property of The Tribe Inn unless otherwise stated, and may not be reproduced without permission.",
          ],
        },
        {
          heading: "Contact Us",
          body: [
            `For any questions about these terms, please contact us at ${siteConfig.contact.email} or ${siteConfig.contact.primaryPhone}.`,
            siteConfig.location.fullAddress,
          ],
        },
      ]}
    />
  );
}
