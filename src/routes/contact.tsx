import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { PageIntro } from "../components/page-intro";
import { ContactExperience } from "../components/contact-experience";
import { pageHead } from "../lib/site";

export const Route = createFileRoute("/contact")({
  validateSearch: z.object({ subject: z.string().optional() }),
  head: () =>
    pageHead(
      "Contact Attestar Company Limited in Rwanda",
      "Contact Attestar in Rwanda for generator spare parts, filter identification, technical support or training enquiries. Share your equipment details and request a quote.",
      "/contact",
      { breadcrumb: "Contact" },
    ),
  component: Contact,
});

function Contact() {
  const { subject } = Route.useSearch();

  return (
    <>
      <PageIntro
        eyebrow="LET'S FIND YOUR SOLUTION"
        title={
          <>
            Contact Attestar
            <br />
            <span>in Rwanda.</span>
          </>
        }
        description="Need a component, technical support or practical training? Tell us what you’re working on."
      />
      <ContactExperience initialSubject={subject || "General enquiry"} />
    </>
  );
}
