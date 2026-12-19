import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "../components/page-intro";
import { TrainingAcademy } from "../components/training-academy";
import { pageHead } from "../lib/site";

export const Route = createFileRoute("/training")({
  head: () =>
    pageHead(
      "Generator Repair Training in Rwanda",
      "Enquire about practical generator repair and maintenance training in Rwanda. Discuss operation, electrical controls and technical skills directly with Attestar.",
      "/training",
      { breadcrumb: "Technical training", image: "/images/seo-training.jpg" },
    ),
  component: Training,
});

function Training() {
  return (
    <>
      <PageIntro
        eyebrow="ATTESTAR TRAINING ACADEMY"
        title={
          <>
            Generator Repair Training
            <br />
            <span>in Rwanda.</span>
          </>
        }
        description="Explore practical training information for generator operators, technicians and engineering teams. Contact Attestar to discuss the level, schedule and fees; lessons are not delivered through this website."
      />
      <TrainingAcademy />
    </>
  );
}
