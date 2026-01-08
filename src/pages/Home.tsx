import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

export default function Home() {
  return (
    <div className="container-fluid app-main px-0">
      {/* HERO */}
      <section className="home-hero">
        <div className="container-xxl px-4">
          <div className="row align-items-center g-4">
            <div className="col-12 col-lg-7">
              <motion.div initial="hidden" animate="show" variants={fadeUp}>
                <div className="home-eyebrow">English Center</div>
                <h1 className="home-title">
                  Learn English with a clear plan — not random “tips”.
                </h1>
                <p className="home-subtitle">
                  Live classes, IELTS preparation, and structured self-study —
                  designed for busy students who still want real progress.
                </p>

                <div className="d-flex flex-wrap gap-2 mt-3">
                  <Link to="/courses" className="btn btn-primary home-cta">
                    Explore courses
                  </Link>
                  <Link to="/signup" className="btn btn-outline-primary home-cta-outline">
                    Create account
                  </Link>
                </div>

                <div className="home-trust mt-3">
                  <span className="home-dot" />
                  <span>Flexible schedules</span>
                  <span className="home-sep">•</span>
                  <span>Clear learning paths</span>
                  <span className="home-sep">•</span>
                  <span>Trackable progress</span>
                </div>
              </motion.div>
            </div>

            <div className="col-12 col-lg-5">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="home-hero-card shadow-sm"
              >
                <div className="home-hero-card-body">
                  <div className="home-mini-title">Start here</div>
                  <div className="home-mini-sub">
                    Pick one path. Stay consistent. Let the system do the heavy lifting.
                  </div>

                  <div className="d-grid gap-2 mt-3">
                    <Link to="/login" className="btn btn-dark">
                      Log in
                    </Link>
                    <Link to="/courses" className="btn btn-light border">
                      Browse course catalogue →
                    </Link>
                  </div>

                  <div className="home-mini-foot mt-3">
                    Tip: don’t “study harder”. Study with a lane. 🙂
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* PATHWAYS */}
      <section className="home-section">
        <div className="container-xxl px-4">
          <div className="d-flex align-items-end justify-content-between gap-3 mb-3">
            <div>
              <h2 className="home-h2">Choose your learning path</h2>
              <p className="home-muted m-0">
                Four clean options — no chaos, no guesswork.
              </p>
            </div>
            <Link to="/courses" className="home-link">
              View all →
            </Link>
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="row g-4"
          >
            {[
              { icon: "🎥", title: "Live classes", desc: "Small group sessions with structured practice and feedback.", cta: "Explore live options →" },
              { icon: "🧪", title: "IELTS preparation", desc: "Focus on speaking, writing, reading, listening — your choice.", cta: "Prepare for IELTS →" },
              { icon: "👤", title: "Personal tutoring", desc: "1-to-1 sessions based on a personal plan and targeted goals.", cta: "Find a tutor →" },
              { icon: "📚", title: "Self-study", desc: "Learn at your own pace with guided modules and checkpoints.", cta: "Start self-study →" },
            ].map((p) => (
              <div key={p.title} className="col-12 col-md-6 col-lg-3">
                <motion.div variants={fadeUp} className="home-path card h-100 shadow-sm border-0">
                  <div className="card-body">
                    <div className="home-icon">{p.icon}</div>
                    <div className="home-path-title">{p.title}</div>
                    <div className="home-path-desc">{p.desc}</div>
                  </div>
                  <div className="card-footer bg-transparent border-0 pt-0">
                    <Link to="/courses" className="home-path-cta">
                      {p.cta}
                    </Link>
                  </div>
                </motion.div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="home-section home-section-soft">
        <div className="container-xxl px-4">
          <div className="row g-4 align-items-start">
            <div className="col-12 col-lg-5">
              <h2 className="home-h2">How it works</h2>
              <p className="home-muted">
                Old-school effective: pick a track, train consistently, measure results.
              </p>
              <Link to="/courses" className="btn btn-primary">
                Get started →
              </Link>
            </div>

            <div className="col-12 col-lg-7">
              <div className="row g-3">
                {[
                  { n: "1", t: "Choose a goal", d: "IELTS, general English, or skill-focused." },
                  { n: "2", t: "Follow the plan", d: "Lessons + practice + feedback loops." },
                  { n: "3", t: "Track progress", d: "Stay on course and improve steadily." },
                ].map((s) => (
                  <div key={s.n} className="col-12 col-md-4">
                    <div className="home-step card border-0 shadow-sm">
                      <div className="card-body">
                        <div className="home-step-num">{s.n}</div>
                        <div className="home-step-title">{s.t}</div>
                        <div className="home-step-desc">{s.d}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="home-note mt-3">
                If you try to do everything at once, you’ll do nothing well. Pick one lane.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK CTA */}
      <section className="home-section">
        <div className="container-xxl px-4">
          <div className="home-level card border-0 shadow-sm">
            <div className="card-body p-4 p-md-5">
              <div className="row align-items-center g-3">
                <div className="col-12 col-lg-7">
                  <h3 className="home-h3 m-0">Not sure where to start?</h3>
                  <p className="home-muted mt-2 mb-0">
                    Do a quick level check, then we’ll point you to the best pathway.
                  </p>
                </div>
                <div className="col-12 col-lg-5">
                  <div className="d-flex gap-2 justify-content-lg-end flex-wrap">
                    <Link to="/signup" className="btn btn-primary">
                      Take a level check
                    </Link>
                    <Link to="/courses" className="btn btn-outline-secondary">
                      Browse courses
                    </Link>
                  </div>
                </div>
              </div>

              <div className="text-muted small mt-3">
                (You can later replace this CTA with your actual placement test module.)
              </div>
            </div>
          </div>
        </div>
      </section>

      <div style={{ height: 8 }} />
    </div>
  );
}
