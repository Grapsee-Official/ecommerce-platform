import React from 'react';
import { 
  FaTruck, 
  FaShieldAlt, 
  FaUndoAlt, 
  FaLeaf,
  FaHeadset,
  FaGift 
} from 'react-icons/fa';
import { COLORS } from '../constants/theme';

const FeaturesStrip = () => {
  const features = [
    { 
      icon: FaTruck, 
      title: "Free Shipping", 
      subtitle: "On orders over $150",
      description: "Express delivery available"
    },
    { 
      icon: FaShieldAlt, 
      title: "Secure Payment", 
      subtitle: "Powered by Stripe",
      description: "256-bit SSL encryption"
    },
    { 
      icon: FaUndoAlt, 
      title: "Easy Returns", 
      subtitle: "30-day free returns",
      description: "Hassle-free process"
    },
    { 
      icon: FaHeadset, 
      title: "24/7 Support", 
      subtitle: "Live chat & email",
      description: "We're here to help"
    },
  ];

  return (
    <section style={{ 
      background: "linear-gradient(135deg, #0a0a0a 0%, #1a1208 100%)",
      padding: "50px 24px",
      borderTop: "1px solid rgba(200,169,126,0.1)",
      borderBottom: "1px solid rgba(200,169,126,0.1)",
    }}>
      <div style={{
        maxWidth: "1400px",
        margin: "0 auto",
      }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <span style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: "0.75rem",
            color: COLORS.secondary,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            background: `${COLORS.secondary}10`,
            padding: "4px 12px",
            borderRadius: "20px",
          }}>
            Why Choose Us
          </span>
          <h3 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "2rem",
            color: "#fff",
            marginTop: "15px",
            fontWeight: 600,
          }}>
            The MAISON <span style={{ color: COLORS.secondary }}>Experience</span>
          </h3>
        </div>

        {/* Features Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "30px",
          perspective: "1000px",
        }}>
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                style={{
                  background: "rgba(255,255,255,0.03)",
                  backdropFilter: "blur(10px)",
                  padding: "30px 20px",
                  borderRadius: "16px",
                  textAlign: "center",
                  transition: "all 0.3s ease",
                  border: "1px solid rgba(200,169,126,0.1)",
                  cursor: "default",
                  transform: "translateY(0)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-5px)";
                  e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                  e.currentTarget.style.borderColor = COLORS.secondary + "40";
                  e.currentTarget.style.boxShadow = `0 20px 40px rgba(0,0,0,0.4)`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                  e.currentTarget.style.borderColor = "rgba(200,169,126,0.1)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                {/* Icon Container */}
                <div style={{
                  background: `linear-gradient(135deg, ${COLORS.secondary}20, ${COLORS.secondary}05)`,
                  width: "70px",
                  height: "70px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 20px",
                  transition: "all 0.3s ease",
                }}>
                  <Icon 
                    size={30} 
                    color={COLORS.secondary}
                    style={{
                      transition: "transform 0.3s ease",
                    }}
                  />
                </div>

                {/* Content */}
                <h4 style={{
                  color: "#fff",
                  fontSize: "1.1rem",
                  fontWeight: 600,
                  marginBottom: "5px",
                  fontFamily: "'Outfit', sans-serif",
                }}>
                  {feature.title}
                </h4>
                
                <p style={{
                  color: COLORS.secondary,
                  fontSize: "0.9rem",
                  fontWeight: 500,
                  marginBottom: "8px",
                }}>
                  {feature.subtitle}
                </p>
                
                <p style={{
                  color: "#888",
                  fontSize: "0.8rem",
                  fontFamily: "'DM Mono', monospace",
                }}>
                  {feature.description}
                </p>

                {/* Hover Effect Line */}
                <div style={{
                  width: "0%",
                  height: "2px",
                  background: COLORS.secondary,
                  margin: "15px auto 0",
                  transition: "width 0.3s ease",
                }} className="hover-line" />
              </div>
            );
          })}
        </div>

        {/* Trust Badges */}
        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          marginTop: "40px",
          flexWrap: "wrap",
        }}>
          {["SSL Secure", "100% Authentic", "Price Match", "Loyalty Points"].map((badge) => (
            <div
              key={badge}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                color: "#888",
                fontSize: "0.85rem",
              }}
            >
              <span style={{
                width: "6px",
                height: "6px",
                background: COLORS.secondary,
                borderRadius: "50%",
              }} />
              {badge}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesStrip;