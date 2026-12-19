import { BadgeCheck, Heart, MessageCircle, Repeat2, Star } from "lucide-react";

const avatarReference =
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screen%20Shot%202026-12-15%20at%2010.04.21-MnzApjF7ErQ7r9aX2bcHEXDzHmAyeW.png";

const testimonialPosts = [
  {
    name: "Mina Hart",
    handle: "@minahart",
    initials: "MH",
    avatarPosition: "-419px, -60px",
    date: "Mar 3",
    quote:
      "The rare product that makes our operating cadence feel lighter without hiding any of the hard parts.",
    replies: "48",
    reposts: "212",
    likes: "2.4k",
  },
  {
    name: "Callum Price",
    handle: "@callumprice",
    initials: "CP",
    avatarPosition: "-681px, -60px",
    date: "Feb 24",
    quote:
      "I opened Cadence for a launch checklist and ended up moving the whole studio over before Friday.",
    replies: "31",
    reposts: "96",
    likes: "918",
  },
  {
    name: "Aya Mensah",
    handle: "@ayamensah",
    initials: "AM",
    avatarPosition: "-419px, -269px",
    date: "Feb 18",
    quote:
      "Clear enough for leadership, flexible enough for the people doing the actual work. That gap is usually where tools fail.",
    replies: "57",
    reposts: "144",
    likes: "1.7k",
  },
  {
    name: "Felix Chen",
    handle: "@felixchen",
    initials: "FC",
    avatarPosition: "-681px, -269px",
    date: "Feb 11",
    quote: "The first project hub my team did not immediately try to rebuild in a spreadsheet.",
    replies: "19",
    reposts: "63",
    likes: "604",
  },
];

export function SocialProof() {
  return (
    <section className="social-proof-section section" aria-labelledby="social-proof-title">
      <p className="container social-sample-note">Sample testimonial layouts — not verified Attestar customer reviews.</p>
      <div className="container social-proof-layout">
        <article className="social-proof-featured">
          <div className="social-rating" role="img" aria-label="Sample five-star rating">
            {Array.from({ length: 5 }, (_, index) => (
              <Star key={index} size={15} fill="currentColor" aria-hidden="true" />
            ))}
          </div>
          <blockquote id="social-proof-title">
            “Cadence made our team feel ten people larger without adding a single meeting to the
            calendar.”
          </blockquote>
          <div className="social-featured-author">
            <span className="social-avatar" aria-hidden="true">
              <span>CW</span>
              <img
                className="social-avatar-photo"
                src={avatarReference}
                alt=""
                width={917}
                height={499}
                loading="lazy"
                style={{ transform: "translate(-60px, -298px)" }}
              />
            </span>
            <span>
              <strong>Clara Weiss</strong>
              <small>Head of Ops, Northstar</small>
            </span>
            <BadgeCheck size={15} aria-hidden="true" />
          </div>
          <div className="social-featured-brands">
            <span className="social-brand-label">In good company</span>
            <div className="social-brand-list" aria-label="Featured customer organizations">
              <span>Northstar</span>
              <span>Relay</span>
              <span>Forma</span>
              <span>Alpenglow</span>
            </div>
          </div>
        </article>

        <div className="social-post-grid">
          {testimonialPosts.map((post) => (
            <article className="social-post-card" key={post.name}>
              <div className="social-post-topline">
                <div className="social-author">
                  <span className="social-avatar" aria-hidden="true">
                    <span>{post.initials}</span>
                    <img
                      className="social-avatar-photo"
                      src={avatarReference}
                      alt=""
                      width={917}
                      height={499}
                      loading="lazy"
                      style={{ transform: `translate(${post.avatarPosition})` }}
                    />
                  </span>
                  <span className="social-author-copy">
                    <strong>
                      {post.name}{" "}
                      <BadgeCheck size={12} aria-hidden="true" />
                    </strong>
                    <small>{post.handle}</small>
                  </span>
                </div>
                <time>{post.date}</time>
              </div>
              <p className="social-post-quote">{post.quote}</p>
              <div
                className="social-engagement"
                role="group"
                aria-label={`${post.name} post engagement`}
              >
                <span>
                  <MessageCircle size={13} aria-hidden="true" />
                  {post.replies}
                  <span className="sr-only"> replies</span>
                </span>
                <span>
                  <Repeat2 size={13} aria-hidden="true" />
                  {post.reposts}
                  <span className="sr-only"> reposts</span>
                </span>
                <span>
                  <Heart size={13} aria-hidden="true" />
                  {post.likes}
                  <span className="sr-only"> likes</span>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
