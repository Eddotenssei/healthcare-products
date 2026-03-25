// import { useState } from "react";
import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const navLinks = [
  { name: "სერვისები", href: "/services" },
  { name: "ინდუსტრიები", href: "/industries" },
  { name: "ჩვენს შესახებ", href: "/about" },
  { name: "პროდუქცია", href: "/products" },
];

const FoodForHealthHomepage = () => {
  const values = [
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
      title: "სანდოობა",
      description:
        "ჩვენი გამოცდილება და პროფესიონალიზმი უზრუნველყოფს თქვენი ბიზნესის უსაფრთხოებას.",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
      title: "პარტნიორობა",
      description:
        "ვმუშაობთ თქვენთან ერთად, როგორც პარტნიორები, თქვენი მიზნების მისაღწევად.",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
        </svg>
      ),
      title: "ექსპერტიზა",
      description:
        "წლების გამოცდილება საკვების უსაფრთხოების სფეროში საქართველოსა და საერთაშორისო ბაზარზე.",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
        </svg>
      ),
      title: "ინოვაცია",
      description:
        "თანამედროვე მეთოდები და მიდგომები თქვენი პროდუქციის ხარისხის უზრუნველსაყოფად.",
    },
  ];

  const services = [
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />
          <path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0z" />
        </svg>
      ),
      title: "HACCP-ის დანერგვა",
      description:
        "სრული დახმარება HACCP სისტემის დანერგვასა და სერტიფიცირებაში თქვენი საწარმოსთვის.",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
          <rect x="9" y="3" width="6" height="4" rx="2" />
          <path d="M9 12h6" />
          <path d="M9 16h6" />
        </svg>
      ),
      title: "ეტიკეტირება",
      description:
        "პროდუქციის ეტიკეტირების მოთხოვნებთან შესაბამისობა ადგილობრივი და საერთაშორისო სტანდარტებით.",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      ),
      title: "ვარგისიანობის ვადის განსაზღვრა",
      description:
        "პროდუქციის ვარგისიანობის ვადის სწორად განსაზღვრა ლაბორატორიული ტესტირებით.",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      ),
      title: "იმპორტი/ექსპორტი",
      description:
        "საკვები პროდუქციის იმპორტისა და ექსპორტის რეგულაციებთან შესაბამისობის უზრუნველყოფა.",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      ),
      title: "საწარმოს დაგეგმარება",
      description:
        "საკვები საწარმოს სწორი დაგეგმარება ჰიგიენური და უსაფრთხოების სტანდარტების დაცვით.",
    },
  ];

  return (
    <div
      style={{
        fontFamily: "Inter, system-ui, sans-serif",
        backgroundColor: "#F8FAF9",
        color: "#1B1B1B",
        minHeight: "100vh",
      }}
    >
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section
        style={{
          background:
            "linear-gradient(135deg, #F8FAF9 0%, #E8F5EE 50%, #D4EDDF 100%)",
          padding: "80px 16px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Subtle pattern overlay */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: `radial-gradient(circle at 20% 80%, rgba(116, 198, 157, 0.15) 0%, transparent 50%),
                           radial-gradient(circle at 80% 20%, rgba(45, 106, 79, 0.1) 0%, transparent 50%)`,
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            textAlign: "center",
            position: "relative",
            zIndex: 1,
          }}
        >
          <h1
            style={{
              fontSize: "clamp(32px, 5vw, 56px)",
              fontWeight: 700,
              color: "#1B1B1B",
              marginBottom: "24px",
              lineHeight: 1.2,
            }}
          >
            საკვების უსაფრთხოება
            <br />
            თქვენი ბიზნესისთვის
          </h1>
          <p
            style={{
              fontSize: "18px",
              color: "#4A4A4A",
              maxWidth: "600px",
              margin: "0 auto 40px",
              lineHeight: 1.6,
            }}
          >
            პროფესიონალური კონსულტაცია და მხარდაჭერა საკვების უსაფრთხოების
            სფეროში. დავეხმარებით თქვენს ბიზნესს მიაღწიოს საერთაშორისო
            სტანდარტებს.
          </p>
          <button
            style={{
              backgroundColor: "#2D6A4F",
              color: "#FFFFFF",
              border: "none",
              padding: "16px 40px",
              borderRadius: "6px",
              fontSize: "16px",
              fontWeight: 600,
              cursor: "pointer",
              transition: "all 0.2s",
              boxShadow: "0 4px 14px rgba(45, 106, 79, 0.3)",
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = "#245A42";
              e.target.style.transform = "translateY(-2px)";
              e.target.style.boxShadow = "0 6px 20px rgba(45, 106, 79, 0.4)";
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = "#2D6A4F";
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "0 4px 14px rgba(45, 106, 79, 0.3)";
            }}
          >
            დაიწყეთ ახლავე
          </button>
        </div>
      </section>

      {/* Who We Are Section */}
      <section
        id="about"
        style={{ padding: "80px 16px", backgroundColor: "#FFFFFF" }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "64px",
            alignItems: "center",
          }}
        >
          <div>
            <h2
              style={{
                fontSize: "36px",
                fontWeight: 700,
                color: "#1B1B1B",
                marginBottom: "24px",
              }}
            >
              ვინ ვართ ჩვენ
            </h2>
            <p
              style={{
                fontSize: "16px",
                color: "#4A4A4A",
                lineHeight: 1.7,
                marginBottom: "16px",
              }}
            >
              FoodForHealth არის საქართველოში წამყვანი საკვების უსაფრთხოების
              საკონსულტაციო კომპანია. ჩვენ გთავაზობთ პროფესიონალურ მომსახურებას
              HACCP-ის დანერგვის, ეტიკეტირების და საწარმოო პროცესების
              ოპტიმიზაციის მიმართულებით.
            </p>
            <p style={{ fontSize: "16px", color: "#4A4A4A", lineHeight: 1.7 }}>
              ჩვენი გუნდი შედგება გამოცდილი ექსპერტებისგან, რომლებიც
              დაგეხმარებიან თქვენს ბიზნესს მიაღწიოს ადგილობრივ და საერთაშორისო
              სტანდარტებს.
            </p>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <div
              style={{
                width: "100%",
                maxWidth: "400px",
                aspectRatio: "4/3",
                backgroundColor: "#E8F5EE",
                borderRadius: "16px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "16px",
                padding: "32px",
              }}
            >
              <div style={{ display: "flex", gap: "24px" }}>
                <div
                  style={{
                    width: "64px",
                    height: "64px",
                    backgroundColor: "#74C69D",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
                  </svg>
                </div>
                <div
                  style={{
                    width: "64px",
                    height: "64px",
                    backgroundColor: "#2D6A4F",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </div>
                <div
                  style={{
                    width: "64px",
                    height: "64px",
                    backgroundColor: "#74C69D",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
              </div>
              <div style={{ textAlign: "center", marginTop: "16px" }}>
                <p
                  style={{
                    fontSize: "32px",
                    fontWeight: 700,
                    color: "#2D6A4F",
                  }}
                >
                  10+
                </p>
                <p style={{ fontSize: "14px", color: "#4A4A4A" }}>
                  წლიანი გამოცდილება
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section style={{ padding: "80px 16px", backgroundColor: "#F8FAF9" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <h2
            style={{
              fontSize: "36px",
              fontWeight: 700,
              color: "#1B1B1B",
              textAlign: "center",
              marginBottom: "16px",
            }}
          >
            ჩვენი ღირებულებები
          </h2>
          <p
            style={{
              fontSize: "16px",
              color: "#4A4A4A",
              textAlign: "center",
              maxWidth: "600px",
              margin: "0 auto 48px",
            }}
          >
            ვმუშაობთ თქვენთან ერთად, რათა უზრუნველვყოთ თქვენი ბიზნესის წარმატება
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "24px",
            }}
          >
            {values.map((value, index) => (
              <div
                key={index}
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: "8px",
                  padding: "32px 24px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                  transition: "transform 0.2s, box-shadow 0.2s",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow =
                    "0 8px 24px rgba(0,0,0,0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 2px 8px rgba(0,0,0,0.06)";
                }}
              >
                <div style={{ color: "#2D6A4F", marginBottom: "16px" }}>
                  {value.icon}
                </div>
                <h3
                  style={{
                    fontSize: "20px",
                    fontWeight: 600,
                    color: "#1B1B1B",
                    marginBottom: "12px",
                  }}
                >
                  {value.title}
                </h3>
                <p
                  style={{
                    fontSize: "14px",
                    color: "#666666",
                    lineHeight: 1.6,
                  }}
                >
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section
        id="services"
        style={{ padding: "80px 16px", backgroundColor: "#FFFFFF" }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <h2
            style={{
              fontSize: "36px",
              fontWeight: 700,
              color: "#1B1B1B",
              textAlign: "center",
              marginBottom: "16px",
            }}
          >
            ჩვენი სერვისები
          </h2>
          <p
            style={{
              fontSize: "16px",
              color: "#4A4A4A",
              textAlign: "center",
              maxWidth: "600px",
              margin: "0 auto 48px",
            }}
          >
            სრული სპექტრი საკვების უსაფრთხოების მომსახურებისა
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "24px",
            }}
          >
            {services.map((service, index) => (
              <div
                key={index}
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: "8px",
                  padding: "28px 24px",
                  border: "1px solid #E8E8E8",
                  transition: "all 0.2s",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#74C69D";
                  e.currentTarget.style.boxShadow =
                    "0 4px 16px rgba(45, 106, 79, 0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "#E8E8E8";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div
                  style={{
                    width: "52px",
                    height: "52px",
                    backgroundColor: "#E8F5EE",
                    borderRadius: "8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#2D6A4F",
                    marginBottom: "20px",
                  }}
                >
                  {service.icon}
                </div>
                <h3
                  style={{
                    fontSize: "18px",
                    fontWeight: 600,
                    color: "#1B1B1B",
                    marginBottom: "12px",
                  }}
                >
                  {service.title}
                </h3>
                <p
                  style={{
                    fontSize: "14px",
                    color: "#666666",
                    lineHeight: 1.6,
                    marginBottom: "20px",
                  }}
                >
                  {service.description}
                </p>
                <a
                  href={service.link}
                  style={{
                    color: "#2D6A4F",
                    textDecoration: "none",
                    fontSize: "14px",
                    fontWeight: 600,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    transition: "gap 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.gap = "10px")}
                  onMouseLeave={(e) => (e.currentTarget.style.gap = "6px")}
                >
                  გაიგე მეტი
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: "80px 16px", backgroundColor: "#2D6A4F" }}>
        <div
          style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center" }}
        >
          <h2
            style={{
              fontSize: "32px",
              fontWeight: 700,
              color: "#FFFFFF",
              marginBottom: "16px",
            }}
          >
            მზად ხართ დასაწყებად?
          </h2>
          <p
            style={{
              fontSize: "16px",
              color: "rgba(255,255,255,0.85)",
              marginBottom: "32px",
            }}
          >
            მიიღეთ უფასო კონსულტაცია ჩვენი ექსპერტებისგან და გაიგეთ, როგორ
            შეგვიძლია დაგეხმაროთ
          </p>
          <button
            style={{
              backgroundColor: "#FFFFFF",
              color: "#2D6A4F",
              border: "none",
              padding: "16px 40px",
              borderRadius: "6px",
              fontSize: "16px",
              fontWeight: 600,
              cursor: "pointer",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = "#F0F0F0";
              e.target.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = "#FFFFFF";
              e.target.style.transform = "translateY(0)";
            }}
          >
            უფასო კონსულტაცია
          </button>
        </div>
      </section>

      {/* Footer */}

      <Footer />

      {/* Responsive Styles */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }
          .desktop-cta {
            display: none !important;
          }
          .mobile-menu-btn {
            display: block !important;
          }
        }
        @media (min-width: 769px) {
          .mobile-menu {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
};

export default FoodForHealthHomepage;
