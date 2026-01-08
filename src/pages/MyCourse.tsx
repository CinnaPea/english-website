import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";

interface Category {
  id: number;
  name: string;
}

interface Tag {
  id: number;
  name: string;
}

interface Course {
  id: number;
  name: string;
  description: string;
  imageUrl: string | null;
  price?: number;
  sale?: number;
  categoryId?: number;
  category: Category;
  tags?: Tag[];
  sections?: any;
}

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

const PLACEHOLDER =
  "https://images.placeholders.dev/?width=1200&height=600&text=&bgColor=%23e9ecef&textColor=%236c757d";

function CourseCard({
  course,
  isOpen,
  setOpenId,
}: {
  course: Course;
  isOpen: boolean;
  setOpenId: (id: number | null) => void;
}) {
  const imgSrc =
    course.imageUrl && course.imageUrl.trim().length > 0
      ? `https://localhost:7149/${course.imageUrl}`
      : PLACEHOLDER;

  const tagText = (course.tags ?? []).map((t) => t.name).join(" • ");

  return (
    <motion.article
      variants={item}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className={`course-card card h-100 border shadow-sm ${isOpen ? "is-open" : ""}`}
      onMouseEnter={() => setOpenId(course.id)}
      onMouseLeave={() => setOpenId(null)}
    >
      <div className="course-imgwrap">
        <img
          src={imgSrc}
          alt={course.name}
          loading="lazy"
          onError={(e) => (e.currentTarget.src = PLACEHOLDER)}
          className="w-100 h-100"
          style={{ objectFit: "cover" }}
        />
      </div>

      <div className="course-details">
        <div className="card-body course-details-scroll">
          <h2 className="h5 fw-bold mb-2">
            <Link
              to={`/courses/${course.id}`}
              className="course-cta-link"
              aria-label={`Open course: ${course.name}`}
            >
              {course.name}
            </Link>
          </h2>

          <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
            <span className="badge text-bg-light border">
              {course.category?.name ?? "Other"}
            </span>
            {!!tagText && (
              <span className="text-muted small" title={tagText}>
                {tagText}
              </span>
            )}
          </div>

          <p className="text-muted mb-3">{course.description}</p>

          {/* placeholders until backend adds progress fields */}
          <div className="d-flex justify-content-between align-items-center">
            <span className="text-muted small">Progress: —%</span>
            <span className="text-muted small">Last studied: —</span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function normalizeApiError(textOrJson: any) {
  const errors = textOrJson?.errors;
  if (errors && typeof errors === "object") {
    const lines: string[] = [];
    for (const key of Object.keys(errors)) {
      const arr = Array.isArray(errors[key]) ? errors[key] : [String(errors[key])];
      for (const m of arr) lines.push(`${key}: ${m}`);
    }
    if (lines.length) return lines.join("\n");
  }
  if (typeof textOrJson === "string" && textOrJson.trim()) return textOrJson;
  if (textOrJson?.title) return textOrJson.title;
  if (textOrJson?.message) return textOrJson.message;
  return "Failed to load your courses.";
}

export default function MyCourses() {
  const navigate = useNavigate();

  // ✅ CHANGE THIS to your backend endpoint for owned/attended courses
  // Examples:
  // const MY_COURSES_URL = "https://localhost:7149/api/course/my";
  // const MY_COURSES_URL = "https://localhost:7149/api/Auth/my-courses";
  // const MY_COURSES_URL = "https://localhost:7149/api/User/courses";
  const MY_COURSES_URL = useMemo(
    () => "https://localhost:7149/api/course/",
    []
  );

  const [courses, setCourses] = useState<Course[]>([]);
  const [openId, setOpenId] = useState<number | null>(null);

  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    const fetchData = async () => {
      setLoading(true);
      setErrorMsg(null);

      try {
        const res = await fetch(MY_COURSES_URL, {
          method: "GET",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        const text = await res.text();
        let data: any = null;
        try {
          data = text ? JSON.parse(text) : null;
        } catch {
          data = text;
        }

        if (res.status === 401) {
          // token expired / invalid
          localStorage.removeItem("auth_token");
          localStorage.removeItem("auth_user");
          localStorage.removeItem("auth_email");
          navigate("/login", { replace: true });
          return;
        }

        if (!res.ok) {
          setErrorMsg(normalizeApiError(data));
          setCourses([]);
          return;
        }

        // ✅ data should be an array like your sample JSON
        setCourses(Array.isArray(data) ? data : []);
      } catch (err: any) {
        setErrorMsg(err?.message ?? "Network error. Is the API running?");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [MY_COURSES_URL, navigate]);

  const grouped = useMemo(() => {
    return courses.reduce<Record<string, Course[]>>((acc, c) => {
      const key = c.category?.name?.trim() || "Other";
      (acc[key] ??= []).push(c);
      return acc;
    }, {});
  }, [courses]);

  const preferredOrder = ["Combo đặc biệt", "Toeic", "TOEIC", "IELTS", "IELTS General", "HSK", "Other"];
  const categoryNames = useMemo(() => {
    return Object.keys(grouped).sort((a, b) => {
      const ia = preferredOrder.indexOf(a);
      const ib = preferredOrder.indexOf(b);
      if (ia === -1 && ib === -1) return a.localeCompare(b);
      if (ia === -1) return 1;
      if (ib === -1) return -1;
      return ia - ib;
    });
  }, [grouped]);

  return (
    <div className="container-fluid mx-auto px-4 py-4">
      <div className="page-hero mb-3">
        <div className="d-flex align-items-end justify-content-between">
          <div>
            <h1 className="page-title m-0">My courses</h1>
            <div className="text-muted small">
              Courses you’re enrolled in / have access to.
            </div>
          </div>

          <div className="d-flex align-items-center gap-2">
            <div className="text-muted small">{courses.length} courses</div>
            <Link to="/courses" className="btn btn-light border btn-sm">
              Browse all →
            </Link>
          </div>
        </div>
        <div className="page-hero-rule" />
      </div>

      {loading && (
        <div className="text-muted">Loading your courses…</div>
      )}

      {!loading && errorMsg && (
        <div className="alert alert-danger" style={{ whiteSpace: "pre-line" }}>
          {errorMsg}
        </div>
      )}

      {!loading && !errorMsg && courses.length === 0 && (
        <div className="card border-0 shadow-sm">
          <div className="card-body p-4">
            <div className="fw-bold mb-1">No courses yet</div>
            <div className="text-muted">
              Once you enroll, your courses will show up here.
            </div>
            <div className="mt-3">
              <Link to="/courses" className="btn btn-primary">
                Explore courses
              </Link>
            </div>
          </div>
        </div>
      )}

      {!loading && !errorMsg && courses.length > 0 && (
        <>
          {categoryNames.map((cat) => (
            <section key={cat} className="mb-5">
              <div className="d-flex align-items-center gap-2 mb-3">
                <span className="category-chip">{cat}</span>
                <span className="text-muted small">{grouped[cat].length} khóa học</span>
              </div>

              <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="row g-4"
              >
                {grouped[cat].map((course) => (
                  <div key={course.id} className="col-12 col-md-6 col-lg-4">
                    <CourseCard
                      course={course}
                      isOpen={openId === course.id}
                      setOpenId={setOpenId}
                    />
                  </div>
                ))}
              </motion.div>
            </section>
          ))}
        </>
      )}
    </div>
  );
}
