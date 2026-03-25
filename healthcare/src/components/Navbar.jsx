import { useState } from "react";
import { Link } from "react-router-dom";

const navLinks = [
  { name: "სერვისები", href: "/services" },
  { name: "ინდუსტრიები", href: "/industries" },
  { name: "ჩვენს შესახებ", href: "/about" },
  { name: "პროდუქცია", href: "/products" },
];

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav style={{ backgroundColor: "#FFFFFF", boxShadow: "0 1px 3px rgba(0,0,0,0.1)", position: "sticky", top: 0, zIndex: 100 }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 16px", display: "flex", alignItems: "center", justifyContent: "space-between", height: "72px" }}>
        
        <Link to="/" style={{ display: "flex", alignItems: "center", gap: "8px", textDecoration: "none" }}>
          <div style={{ width: "36px", height: "36px", backgroundColor: "#2D6A4F", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2a10 10 0 1 0 10 10H12V2z" />
              <path d="M12 2a10 10 0 0 1 10 10" />
              <circle cx="12" cy="12" r="6" />
            </svg>
          </div>
          <span style={{ fontWeight: 700, fontSize: "20px", color: "#2D6A4F" }}>FoodForHealth</span>
        </Link>

        <div style={{ display: "flex", alignItems: "center", gap: "32px" }} className="desktop-nav">
          {navLinks.map((link) => (
            <Link key={link.name} to={link.href} style={{ color: "#1B1B1B", textDecoration: "none", fontSize: "15px", fontWeight: 500, transition: "color 0.2s" }}
              onMouseEnter={(e) => (e.target.style.color = "#2D6A4F")}
              onMouseLeave={(e) => (e.target.style.color = "#1B1B1B")}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <button style={{ backgroundColor: "#2D6A4F", color: "#FFFFFF", border: "none", padding: "12px 24px", borderRadius: "6px", fontSize: "14px", fontWeight: 600, cursor: "pointer" }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = "#245A42")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "#2D6A4F")}
          className="desktop-cta"
        >
          უფასო კონსულტაცია
        </button>

        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} style={{ display: "none", background: "none", border: "none", cursor: "pointer", padding: "8px" }} className="mobile-menu-btn">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1B1B1B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {mobileMenuOpen ? (<><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>) : (<><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" /></>)}
          </svg>
        </button>
      </div>

      {mobileMenuOpen && (
        <div style={{ backgroundColor: "#FFFFFF", borderTop: "1px solid #E5E5E5", padding: "16px" }} className="mobile-menu">
          {navLinks.map((link) => (
            <Link key={link.name} to={link.href} style={{ display: "block", padding: "12px 0", color: "#1B1B1B", textDecoration: "none", fontSize: "15px", fontWeight: 500 }}>
              {link.name}
            </Link>
          ))}
          <button style={{ backgroundColor: "#2D6A4F", color: "#FFFFFF", border: "none", padding: "12px 24px", borderRadius: "6px", fontSize: "14px", fontWeight: 600, cursor: "pointer", width: "100%", marginTop: "16px" }}>
            უფასო კონსულტაცია
          </button>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) { .desktop-nav { display: none !important; } .desktop-cta { display: none !important; } .mobile-menu-btn { display: block !important; } }
        @media (min-width: 769px) { .mobile-menu { display: none !important; } }
      `}</style>
    </nav>
  );
};

export default Navbar;