import { MessageCircle, Wrench } from "lucide-react";
import { customerReviews } from "../lib/customer-reviews";
export function SocialProof() {
  const featured = customerReviews[0]!;
  return (
    <section className="social-proof-section section" aria-labelledby="social-proof-title">
      <div className="container ax-center-head review-heading">
        <span className="ax-overline">CUSTOMER EXPERIENCES</span>
        <h2 id="social-proof-title">What Our Customers Say</h2>
        <p>
          Discover customer experiences with Attestar Company Limited, from sourcing generator spare
          parts to finding compatible filters and accessing technical training.
        </p>
      </div>
      <p className="container social-sample-note">
        Sample content — illustrative copy, not verified Attestar customer reviews.
      </p>
      <div className="container social-proof-layout">
        <article className="social-proof-featured">
          <span className="review-label">
            {featured.status === "sample" ? "Sample experience" : "Customer experience"}
          </span>
          <blockquote>“{featured.quote}”</blockquote>
          <div className="social-featured-author">
            <span className="social-avatar">
              <Wrench size={18} />
            </span>
            <span>
              <strong>{featured.topic}</strong>
              <small>{featured.attribution ?? "Illustrative sample · no customer identity"}</small>
            </span>
          </div>
        </article>
        <div className="social-post-grid">
          {customerReviews.slice(1).map((r) => (
            <article className="social-post-card" key={r.id}>
              <div className="social-post-topline">
                <span className="social-author-copy">
                  <strong>{r.topic}</strong>
                  <small>
                    {r.status === "sample"
                      ? "Sample experience · not a genuine review"
                      : r.attribution}
                  </small>
                </span>
                <MessageCircle size={16} aria-hidden="true" />
              </div>
              <p className="social-post-quote">“{r.quote}”</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
