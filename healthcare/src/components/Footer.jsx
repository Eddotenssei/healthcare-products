import { Link } from "react-router-dom";

const navLinks = [
  { name: "სერვისები", href: "/services" },
  { name: "ინდუსტრიები", href: "/industries" },
  { name: "ჩვენს შესახებ", href: "/about" },
  { name: "პროდუქცია", href: "/products" },
];

const Footer = () => {
  return (
    <footer style={{ backgroundColor: "#1B1B1B", color: "#FFFFFF", padding: "64px 16px 32px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "48px", marginBottom: "48px" }}>
          
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
              <div style={{ width: "36px", height: "36px", backgroundColor: "#2D6A4F", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2a10 10 0 1 0 10 10H12V2z" />
                  <path d="M12 2a10 10 0 0 1 10 10" />
                  <circle cx="12" cy="12" r="6" />
                </svg>
              </div>
              <span style={{ fontWeight: 700, fontSize: "18px" }}>FoodForHealth</span>
            </div>
            <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.7)", lineHeight: 1.6 }}>საკვების უსაფრთხოების პროფესიონალური კონსულტაცია თქვენი ბიზნესისთვის</p>
          </div>

          <div>
            <h4 style={{ fontSize: "14px", fontWeight: 600, marginBottom: "16px", color: "rgba(255,255,255,0.5)", textTransform: "uppercase", letterSpacing: "1px" }}>ნავიგაცია</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {navLinks.map((link) => (
                <li key={link.name} style={{ marginBottom: "12px" }}>
                  <Link to={link.href} style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none", fontSize: "14px" }}
                    onMouseEnter={(e) => (e.target.style.color = "#74C69D")}
                    onMouseLeave={(e) => (e.target.style.color = "rgba(255,255,255,0.7)")}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: "14px", fontWeight: 600, marginBottom: "16px", color: "rgba(255,255,255,0.5)", textTransform: "uppercase", letterSpacing: "1px" }}>სერვისები</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {[
                { name: "HACCP-ის დანერგვა", href: "/services/haccp" },
                { name: "ეტიკეტირება", href: "/services/labeling" },
                { name: "ვარგისიანობის ვადა", href: "/services/shelf-life" },
                { name: "იმპორტი/ექსპორტი", href: "/services/import-export" },
              ].map((s) => (
                <li key={s.name} style={{ marginBottom: "12px" }}>
                  <Link to={s.href} style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none", fontSize: "14px" }}
                    onMouseEnter={(e) => (e.target.style.color = "#74C69D")}
                    onMouseLeave={(e) => (e.target.style.color = "rgba(255,255,255,0.7)")}
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: "14px", fontWeight: 600, marginBottom: "16px", color: "rgba(255,255,255,0.5)", textTransform: "uppercase", letterSpacing: "1px" }}>კონტაქტი</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              <li style={{ marginBottom: "12px", display: "flex", alignItems: "center", gap: "8px" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#74C69D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px" }}>+995 XXX XXX XXX</span>
              </li>
              <li style={{ marginBottom: "12px", display: "flex", alignItems: "center", gap: "8px" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#74C69D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px" }}>info@foodforhealth.ge</span>
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#74C69D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" />
                </svg>
                <span style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px" }}>თბილისი, საქართველო</span>
              </li>
            </ul>
          </div>
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "24px", textAlign: "center" }}>
          <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.5)" }}>© 2026 FoodForHealth. ყველა უფლება დაცულია.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;