import React from 'react';
import { 
  FaTruck, 
  FaLock, 
  FaUndoAlt, 
  FaLeaf,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaCcVisa,
  FaCcMastercard,
  FaCcAmex,
  FaCcPaypal,
  FaApple,
  FaAndroid
} from 'react-icons/fa';
import { COLORS } from '../constants/theme';

const Footer = () => {
  const exploreLinks = [
    "New Arrivals",
    "Bestsellers",
    "Sale",
    "Gift Cards",
    "Brands",
    "Lookbook"
  ];

  const aboutLinks = [
    "About Us",
    "Careers",
    "Sustainability",
    "Press",
    "Blog",
    "Affiliate Program"
  ];

  const policyLinks = [
    "Terms & Conditions",
    "Privacy Policy",
    "Return Policy",
    "Shipping Info",
    "FAQ",
    "Size Guide"
  ];

  const supportLinks = [
    "Contact Us",
    "Track Order",
    "Returns Center",
    "Size Chart",
    "Help Center",
    "Feedback"
  ];

  return (
    <footer style={{ 
      background: "#0a0a0a",
      color: "#ffffff",
      fontFamily: "'Outfit', sans-serif",
    }}>
      {/* Main Footer */}
      <div style={{
        maxWidth: "1400px",
        margin: "0 auto",
        padding: "60px 48px 40px",
      }}>
        {/* Footer Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "40px",
          marginBottom: "50px",
        }}>
          {/* Brand Column */}
          <div>
            <h3 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "1.5rem",
              color: COLORS.secondary,
              marginBottom: "20px",
              letterSpacing: "-0.02em",
            }}>
              MAISON <span style={{ color: "#666" }}>·</span> CO
            </h3>
            <p style={{
              color: "#999",
              fontSize: "0.9rem",
              lineHeight: 1.6,
              marginBottom: "20px",
              maxWidth: "250px",
            }}>
              Curating timeless pieces for the discerning few since 2020.
            </p>
            <div style={{ display: "flex", gap: "12px" }}>
              {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "36px",
                    height: "36px",
                    background: "#1a1a1a",
                    borderRadius: "50%",
                    color: COLORS.secondary,
                    transition: "all 0.3s ease",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = COLORS.secondary;
                    e.currentTarget.style.color = "#0a0a0a";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "#1a1a1a";
                    e.currentTarget.style.color = COLORS.secondary;
                  }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* About Links */}
          <div>
            <h4 style={{
              color: COLORS.secondary,
              fontSize: "1rem",
              fontWeight: 600,
              marginBottom: "20px",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
            }}>
              Get To Know Us
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {aboutLinks.map((link) => (
                <li key={link} style={{ marginBottom: "12px" }}>
                  <a
                    href="#"
                    style={{
                      color: "#999",
                      textDecoration: "none",
                      fontSize: "0.9rem",
                      transition: "color 0.2s",
                      cursor: "pointer",
                    }}
                    onMouseEnter={(e) => e.target.style.color = COLORS.secondary}
                    onMouseLeave={(e) => e.target.style.color = "#999"}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Policy Links */}
          <div>
            <h4 style={{
              color: COLORS.secondary,
              fontSize: "1rem",
              fontWeight: 600,
              marginBottom: "20px",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
            }}>
              Policy
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {policyLinks.map((link) => (
                <li key={link} style={{ marginBottom: "12px" }}>
                  <a
                    href="#"
                    style={{
                      color: "#999",
                      textDecoration: "none",
                      fontSize: "0.9rem",
                      transition: "color 0.2s",
                      cursor: "pointer",
                    }}
                    onMouseEnter={(e) => e.target.style.color = COLORS.secondary}
                    onMouseLeave={(e) => e.target.style.color = "#999"}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 style={{
              color: COLORS.secondary,
              fontSize: "1rem",
              fontWeight: 600,
              marginBottom: "20px",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
            }}>
              Customer Support
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {supportLinks.map((link) => (
                <li key={link} style={{ marginBottom: "12px" }}>
                  <a
                    href="#"
                    style={{
                      color: "#999",
                      textDecoration: "none",
                      fontSize: "0.9rem",
                      transition: "color 0.2s",
                      cursor: "pointer",
                    }}
                    onMouseEnter={(e) => e.target.style.color = COLORS.secondary}
                    onMouseLeave={(e) => e.target.style.color = "#999"}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Information Bar */}
        <div style={{
          background: "#0f0f0f",
          padding: "30px",
          borderRadius: "12px",
          marginBottom: "40px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
            <div style={{
              background: COLORS.secondary + "20",
              padding: "12px",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}>
              <FaPhone color={COLORS.secondary} size={18} />
            </div>
            <div>
              <div style={{ color: "#666", fontSize: "0.75rem", marginBottom: "4px" }}>Hotline</div>
              <div style={{ color: "#fff", fontSize: "1rem", fontWeight: 600 }}>09611-262020</div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
            <div style={{
              background: COLORS.secondary + "20",
              padding: "12px",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}>
              <FaPhone color={COLORS.secondary} size={18} />
            </div>
            <div>
              <div style={{ color: "#666", fontSize: "0.75rem", marginBottom: "4px" }}>Corporate Sales</div>
              <div style={{ color: "#fff", fontSize: "1rem", fontWeight: 600 }}>01322-918236</div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
            <div style={{
              background: COLORS.secondary + "20",
              padding: "12px",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}>
              <FaEnvelope color={COLORS.secondary} size={18} />
            </div>
            <div>
              <div style={{ color: "#666", fontSize: "0.75rem", marginBottom: "4px" }}>Email</div>
              <div style={{ color: "#fff", fontSize: "1rem", fontWeight: 600 }}>info@maisonco.com</div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
            <div style={{
              background: COLORS.secondary + "20",
              padding: "12px",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}>
              <FaMapMarkerAlt color={COLORS.secondary} size={18} />
            </div>
            <div>
              <div style={{ color: "#666", fontSize: "0.75rem", marginBottom: "4px" }}>Address</div>
              <div style={{ color: "#fff", fontSize: "0.85rem", maxWidth: "200px" }}>
                28/1, Toyenbee Circular Road, Motijheel C/A, Dhaka-1000
              </div>
            </div>
          </div>
        </div>

        {/* Payment Methods & Copyright */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "20px",
        }}>
          <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
            <span style={{ color: "#666", fontSize: "0.85rem" }}>We Accept:</span>
            <FaCcVisa size={30} color="#1a1f71" />
            <FaCcMastercard size={30} color="#eb001b" />
            <FaCcAmex size={30} color="#006fcf" />
            <FaCcPaypal size={30} color="#003087" />
            <span style={{ 
              background: "#1a1a1a",
              padding: "5px 10px",
              borderRadius: "4px",
              color: "#fff",
              fontSize: "0.75rem",
              fontWeight: 600,
            }}>
              STRIPE
            </span>
          </div>

          <div style={{ color: "#666", fontSize: "0.8rem" }}>
            © {new Date().getFullYear()} MAISON · CO. All rights reserved.
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={{
        background: "#050505",
        padding: "15px 48px",
        borderTop: "1px solid #222",
      }}>
        <div style={{
          maxWidth: "1400px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "15px",
        }}>
          <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
            {["Site Map", "Accessibility", "Cookie Settings", "Your Privacy Choices"].map((link) => (
              <a
                key={link}
                href="#"
                style={{
                  color: "#666",
                  textDecoration: "none",
                  fontSize: "0.75rem",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => e.target.style.color = COLORS.secondary}
                onMouseLeave={(e) => e.target.style.color = "#666"}
              >
                {link}
              </a>
            ))}
          </div>
          <div style={{ color: "#444", fontSize: "0.7rem" }}>
            Secured by Stripe • SSL Encrypted
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;