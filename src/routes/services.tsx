import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "../components/page-intro";
import { ClosingCTA } from "../components/site-layout";
import { ServicesGrid } from "../components/services-grid";
import { pageHead } from "../lib/site";

export const Route = createFileRoute("/services")({
  head: () =>
    pageHead(
      "Generator Repair & Maintenance in Rwanda",
      "Discuss generator repair, maintenance, filter changes, ATS panels, alternator work and fault diagnosis with Attestar in Rwanda. Confirm scope and scheduling.",
      "/services",
      { breadcrumb: "Generator services" },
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
            Generator Repair
            <br />
            <span>& Maintenance.</span>
          </>
        }
        description="Choose a service area and tell us about your equipment. Scope, suitability and scheduling are confirmed before work begins."
      />
      <ServicesGrid />
      <ClosingCTA />
    </>
  );
}
