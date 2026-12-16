import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "../components/page-intro";
import { TrainingAcademy } from "../components/training-academy";
import { pageHead } from "../lib/site";

export const Route = createFileRoute("/training")({
  head: () =>
    pageHead(
      "Generator Training Academy",
      "Practical generator operation, electrical controls and specialist ATS, alternator and synchronization training.",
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
            Learn How Generators Work.
            <br />
            <span>Build Practical Skills.</span>
          </>
        }
        description="Three guided courses for generator operators, technicians and engineering teams. Choose the level that fits your work."
      />
      <TrainingAcademy />
    </>
  );
}
