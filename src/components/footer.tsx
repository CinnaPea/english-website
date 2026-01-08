export default function Footer() {
  return (
    <footer className="app-footer footer-pro">
      <div className="container-fluid px-4">
        <div className="row gy-4 py-4">
          {/* Left: Links */}
          <div className="col-12 col-md-4 col-lg-3">
            <h6 className="footer-title">Quick links</h6>
            <ul className="footer-list">
              <li><a className="footer-link" href="/contact">Contact us</a></li>
              <li><a className="footer-link" href="/privacy">Privacy Policy</a></li>
              <li><a className="footer-link" href="/sitemap">Site map</a></li>
              <li><a className="footer-link" href="/faq">Frequently Asked Questions</a></li>
              <li><a className="footer-link" href="/terms">Terms &amp; Conditions</a></li>
            </ul>

            <div className="d-flex gap-2 mt-3">
              <select className="form-select form-select-sm footer-select" defaultValue="VND">
                <option value="VND">VND ₫</option>
                <option value="USD">USD $</option>
              </select>

              <select className="form-select form-select-sm footer-select" defaultValue="vi">
                <option value="vi">Tiếng Việt</option>
                <option value="en">English</option>
              </select>
            </div>
          </div>

          {/* Middle: About */}
          <div className="col-12 col-md-8 col-lg-6">
            <h6 className="footer-title">About us</h6>
            <p className="footer-text">
              English Center is an e-learning platform for structured courses, practice resources,
              and study guidance. Built for clarity, speed, and student-friendly browsing.
            </p>

            <h6 className="footer-title mt-3">Our mission</h6>
            <p className="footer-text">
              Help students learn efficiently with a clean UI, reliable content organization,
              and an experience that works well on both desktop and mobile.
            </p>

            <div className="d-flex align-items-center gap-2 mt-3">
              <span className="footer-muted">Follow us:</span>
              <a className="footer-social" href="#" aria-label="Facebook">f</a>
              <a className="footer-social" href="#" aria-label="YouTube">▶</a>
              <a className="footer-social" href="#" aria-label="TikTok">♪</a>
            </div>
          </div>

          {/* Right: Identity */}
          <div className="col-12 col-lg-3">
            <h6 className="footer-title">English Center</h6>
            <p className="footer-text mb-2">
              © 2026 Military Technical Academy
            </p>
            <p className="footer-text">
              Trương Khánh Linh • Phạm Trần Nhật Quang • Hà Minh Quang
            </p>
          </div>
        </div>

        {/* bottom legal bar */}
        <div className="footer-bottom py-3">
          <small className="footer-muted">
            This is an academic project demo. Names and content shown are for coursework use.
          </small>
        </div>
      </div>
    </footer>
  );
}
