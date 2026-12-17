"use client";

export type TestimonialItem = {
  name: string;
  role: string;
  initial: string;
  rating: string;
  comment: string;
  altAvatar?: boolean;
};

type TestimonialsSectionProps = {
  rowOne?: TestimonialItem[];
  rowTwo?: TestimonialItem[];
  wrapInBand?: boolean;
};

const DEFAULT_ROW_ONE: TestimonialItem[] = [
  // Apne testimonialsRowOne ke items yahan paste karein
];

const DEFAULT_ROW_TWO: TestimonialItem[] = [
  // Apne testimonialsRowTwo ke items yahan paste karein
];

export default function TestimonialsSection({
  rowOne = DEFAULT_ROW_ONE,
  rowTwo = DEFAULT_ROW_TWO,
  wrapInBand = false,
}: TestimonialsSectionProps) {
  const content = (
    <section className="testimonials-section" id="testimonials">
      <div className="testimonials-header">
        <div className="testimonials-badge">
          <span className="t-dot tl" />
          <span className="t-dot tr" />
          <span className="t-dot bl" />
          <span className="t-dot br" />
          HEAR FROM OUR STUDENTS
        </div>

        <h2>
          We Help Learners Become <span>Curious Thinkers.</span>
        </h2>
      </div>

      <div className="testimonials-marquee-wrapper">
        {/* Row 1 */}
        <div className="testimonials-track testimonials-track--left">
          {[...rowOne, ...rowOne].map((item, idx) => (
            <article className="testimonial-card" key={`r1-${idx}`}>
              <div className="testimonial-user">
                <div
                  className={`testimonial-avatar ${
                    item.altAvatar ? "alt-gold" : ""
                  }`}
                >
                  {item.initial}
                </div>
                <div className="testimonial-meta">
                  <h4>{item.name}</h4>
                  <span>{item.role}</span>
                </div>
              </div>

              <div className="testimonial-divider" />

              <div className="testimonial-rating">
                <span className="testimonial-score">{item.rating}</span>
                <span
                  className="testimonial-stars"
                  aria-label={`${item.rating} out of 5 stars`}
                >
                  ★★★★★
                </span>
              </div>

              <p className="testimonial-text">{item.comment}</p>
            </article>
          ))}
        </div>

        {/* Row 2 */}
        <div className="testimonials-track testimonials-track--right">
          {[...rowTwo, ...rowTwo].map((item, idx) => (
            <article className="testimonial-card" key={`r2-${idx}`}>
              <div className="testimonial-user">
                <div
                  className={`testimonial-avatar ${
                    item.altAvatar ? "alt-gold" : ""
                  }`}
                >
                  {item.initial}
                </div>
                <div className="testimonial-meta">
                  <h4>{item.name}</h4>
                  <span>{item.role}</span>
                </div>
              </div>

              <div className="testimonial-divider" />

              <div className="testimonial-rating">
                <span className="testimonial-score">{item.rating}</span>
                <span
                  className="testimonial-stars"
                  aria-label={`${item.rating} out of 5 stars`}
                >
                  ★★★★★
                </span>
              </div>

              <p className="testimonial-text">{item.comment}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );

  if (wrapInBand) {
    return <div className="testimonials-footer-band">{content}</div>;
  }

  return content;
}