import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "../components/page-intro";
import { ClosingCTA } from "../components/site-layout";
import { ServicesGrid } from "../components/services-grid";
import { pageHead } from "../lib/site";

export const Route = createFileRoute("/services")({
  head: () =>
    pageHead(
      "Generator Repair and Services",
      "Discuss generator repair, scheduled servicing, automatic power switching, alternator work, testing and on-site support.",
    ),
  component: Services,
});

function Services() {
  return (
    <>
      <PageIntro
        eyebrow="ENGINEERING IN ACTION"
        title={
          <>
            Technical support.
            <br />
            <span>One system at a time.</span>
          </>
        }
        description="Choose a service area and tell us about your equipment. Scope, suitability and scheduling are confirmed before work begins."
      />
      <ServicesGrid />
      <ClosingCTA />
    </>
  );
}
