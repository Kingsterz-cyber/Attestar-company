import { Link } from "@tanstack/react-router";
import { ArrowUpRight, BookOpen, Cog, Zap } from "lucide-react";
import { trainingDeliverables, trainingTracks } from "../lib/site";

const trackIcons = [BookOpen, Zap, Cog];

type TrainingAcademyProps = {
  compact?: boolean;
};

export function TrainingAcademy({ compact = false }: TrainingAcademyProps) {
  return (
    <section
      id={compact ? "training" : undefined}
      className={`section training-academy ${compact ? "training-home" : ""}`}
      aria-labelledby="training-academy-title"
    >
      <div className="container">
        <div className="training-academy-heading">
          <div>
            <span className="eyebrow">PRACTICAL TRAINING ACADEMY</span>
            <h2 id="training-academy-title">
              {compact ? (
                <>
                  Learn How Generators Work.
                  <br />
                  <span>Build Practical Skills.</span>
                </>
              ) : (
                "Choose the track that fits your role."
              )}
            </h2>
          </div>
          <div className="training-academy-intro">
            <p>
              Three hands-on courses for generator operators, technicians and engineering teams.
              Training is arranged by cohort or for corporate groups.
            </p>
            <Link
              to="/contact"
              search={{ subject: "Technical training enquiry" }}
              className="button primary training-intake-button"
            >
              Inquire for Next Cohort / Corporate Booking <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>

        <div className="training-track-grid">
          {trainingTracks.map((track, index) => {
            const Icon = trackIcons[index] ?? BookOpen;
            const visibleTopics = compact ? track.topics.slice(0, 2) : track.topics;
            return (
              <article className="training-track-card" key={track.title}>
                <div className="training-track-meta">
                  <span>{track.level}</span>
                  <span>{track.duration}</span>
                </div>
                <Icon className="training-track-icon" size={24} strokeWidth={1.7} />
                <h3>{track.title}</h3>
                <p className="training-track-audience">
                  <strong>For:</strong> {track.audience}
                </p>
                <ul>
                  {visibleTopics.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <div className="training-deliverables">
          <figure className="training-deliverables-photo">
            <img
              src="/generator-training-workshop.png"
              alt="Illustrative scene of an instructor showing adult trainees a diesel generator"
              width={1536}
              height={1024}
              loading="lazy"
            />
            <figcaption>Illustrative generator training workshop scene</figcaption>
          </figure>
          <div className="training-deliverables-copy">
            <span className="eyebrow">PRACTICAL DELIVERABLES</span>
            <h3>Learn it. Practice it. Take it back to work.</h3>
            <ul>
              {trainingDeliverables.map((deliverable) => (
                <li key={deliverable}>{deliverable}</li>
              ))}
            </ul>
            <p className="training-schedule-note">
              Cohort dates and corporate bookings are confirmed when you enquire.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
