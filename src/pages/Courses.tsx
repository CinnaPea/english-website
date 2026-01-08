import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface Category {
  id: number;
  name: string;
}
interface Course {
  id: number;
  name: string;
  description: string;
  imageUrl: string;
  category: Category;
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
            <a
              href={`/courses/${course.id}`}
              className="course-cta-link"
              aria-label={`Open course: ${course.name}`}>
            {course.name}
            </a>
            </h2>
          <p className="text-muted mb-3">{course.description}</p>
        </div>
      </div>
    </motion.article>
  );
}

export default function Courses() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [openId, setOpenId] = useState<number | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("https://localhost:7149/api/course");
      const data = await res.json();
      setCourses(data);
    };
    fetchData();
  }, []);

  const grouped = courses.reduce<Record<string, Course[]>>((acc, c) => {
    const key = c.category?.name?.trim() || "Other";
    (acc[key] ??= []).push(c);
    return acc;
  }, {});

  const preferredOrder = ["Combo đặc biệt", "TOEIC", "IELTS", "HSK", "Other"];
  const categoryNames = Object.keys(grouped).sort((a, b) => {
    const ia = preferredOrder.indexOf(a);
    const ib = preferredOrder.indexOf(b);
    if (ia === -1 && ib === -1) return a.localeCompare(b);
    if (ia === -1) return 1;
    if (ib === -1) return -1;
    return ia - ib;
  });

  return (
    <div className="container-fluid mx-auto app-main px-4 py-4">
      <div className="page-hero mb-3">
        <div className="d-flex align-items-end justify-content-between">
          <h1 className="page-title m-0">Các khóa học</h1>
          <div className="text-muted small">{courses.length} courses</div>
        </div>
        <div className="page-hero-rule" />
      </div>

      {categoryNames.map((cat) => (
        <section key={cat} className="mb-5">
          <div className="d-flex align-items-center gap-2 mb-3">
            <span className="category-chip">{cat}</span>
            <span className="text-muted small">{grouped[cat].length} khóa học</span>
          </div>

          <motion.div variants={container} initial="hidden" animate="show" className="row g-4">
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
    </div>
  );
}
