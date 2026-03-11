import React, { useState, useEffect, useCallback } from 'react';
import { 
  FaArrowRight, 
  FaPlay, 
  FaStar,
  FaRegHeart,
  FaTruck, 
  FaShieldAlt, 
  FaLeaf,
  FaChevronLeft,
  FaChevronRight,
  FaRegClock,
  FaCheckCircle,
  FaGem,
  FaGlobe
} from 'react-icons/fa';
import { COLORS } from '../constants/theme';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);

  const heroSlides = [
    {
      title: "Crafted for the Discerning Few",
      subtitle: "New Collection — SS 2024",
      description: "Timeless pieces built from the finest materials — ethically sourced, mindfully made, designed to last a lifetime.",
      image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=1200&q=80",
      cta: "Explore Collection",
      tag: "Limited Edition",
      icon: <FaGem />
    },
    {
      title: "Luxury Redefined, Sustainably",
      subtitle: "Eco-Conscious Luxury",
      description: "Discover our commitment to sustainable luxury with pieces that honor both craftsmanship and our planet.",
      image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1200&q=80",
      cta: "Learn More",
      tag: "Sustainable",
      icon: <FaGlobe />
    },
    {
      title: "Timeless Elegance, Modern Soul",
      subtitle: "Heritage Meets Innovation",
      description: "Where traditional craftsmanship meets contemporary design. Each piece tells a story of excellence.",
      image: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=1200&q=80",
      cta: "View Collection",
      tag: "New Arrivals",
      icon: <FaRegClock />
    }
  ];

  const stats = [
    { value: "12K+", label: "Happy Customers", icon: FaRegHeart },
    { value: "500+", label: "Curated Pieces", icon: FaGem },
    { value: "4.9", label: "Avg. Rating", icon: FaStar, suffix: "★" },
    { value: "24/7", label: "Support", icon: FaRegClock }
  ];

  const featuredBrands = [
    "LOUIS VUITTON", "GUCCI", "PRADA", "HERMÈS", "CHANEL", "DIOR",
    "LOUIS VUITTON", "GUCCI", "PRADA", "HERMÈS", "CHANEL", "DIOR"
  ];

  const features = [
    { icon: FaTruck, title: "Express Delivery", desc: "2-3 business days" },
    { icon: FaShieldAlt, title: "Secure Payment", desc: "256-bit SSL encryption" },
    { icon: FaLeaf, title: "Eco-Packaging", desc: "100% recyclable materials" },
    { icon: FaCheckCircle, title: "Authenticity", desc: "100% genuine products" }
  ];

  const handleNextSlide = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    setTimeout(() => setIsAnimating(false), 800);
  }, [isAnimating, heroSlides.length]);

  const handlePrevSlide = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
    setTimeout(() => setIsAnimating(false), 800);
  }, [isAnimating, heroSlides.length]);

  // Auto-slide effect
  useEffect(() => {
    let interval;
    if (autoPlay) {
      interval = setInterval(() => {
        handleNextSlide();
      }, 6000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [autoPlay, handleNextSlide]);

  // Pause auto-play on hover
  const handleMouseEnter = () => setAutoPlay(false);
  const handleMouseLeave = () => setAutoPlay(true);

  const currentHero = heroSlides[currentSlide];

  return (
    <section 
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        position: "relative",
        height: "100vh",
        minHeight: "800px",
        width: "100%",
        overflow: "hidden",
        background: "#0a0a0a",
      }}
    >
      {/* Background Image with Parallax */}
      <div style={{
        position: "absolute",
        inset: 0,
        zIndex: 1,
      }}>
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            style={{
              position: "absolute",
              inset: 0,
              background: `url(${slide.image}) center/cover no-repeat`,
              opacity: index === currentSlide ? 1 : 0,
              transform: index === currentSlide && isAnimating ? "scale(1.1)" : "scale(1)",
              transition: "opacity 0.8s ease, transform 6s ease",
              filter: "brightness(0.5) saturate(1.2)",
            }}
          />
        ))}
        
        {/* Gradient Overlay */}
        <div style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(90deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0.3) 100%)",
          zIndex: 2,
        }} />
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={handlePrevSlide}
        style={{
          position: "absolute",
          left: "30px",
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 10,
          width: "50px",
          height: "50px",
          borderRadius: "50%",
          background: "rgba(255,255,255,0.1)",
          border: "1px solid rgba(255,255,255,0.2)",
          backdropFilter: "blur(10px)",
          color: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          transition: "all 0.3s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = COLORS.secondary;
          e.currentTarget.style.borderColor = COLORS.secondary;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "rgba(255,255,255,0.1)";
          e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)";
        }}
      >
        <FaChevronLeft size={20} />
      </button>

      <button
        onClick={handleNextSlide}
        style={{
          position: "absolute",
          right: "30px",
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 10,
          width: "50px",
          height: "50px",
          borderRadius: "50%",
          background: "rgba(255,255,255,0.1)",
          border: "1px solid rgba(255,255,255,0.2)",
          backdropFilter: "blur(10px)",
          color: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          transition: "all 0.3s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = COLORS.secondary;
          e.currentTarget.style.borderColor = COLORS.secondary;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "rgba(255,255,255,0.1)";
          e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)";
        }}
      >
        <FaChevronRight size={20} />
      </button>

      {/* Slide Indicators */}
      <div style={{
        position: "absolute",
        bottom: "120px",
        left: "48px",
        zIndex: 10,
        display: "flex",
        gap: "12px",
      }}>
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            style={{
              width: "70px",
              height: "3px",
              background: "rgba(255,255,255,0.2)",
              border: "none",
              cursor: "pointer",
              position: "relative",
              overflow: "hidden",
              borderRadius: "2px",
            }}
          >
            <div style={{
              position: "absolute",
              top: 0,
              left: 0,
              height: "100%",
              width: index === currentSlide && autoPlay ? "100%" : index === currentSlide ? "100%" : "0%",
              background: COLORS.secondary,
              transition: index === currentSlide && autoPlay ? "width 6s linear" : "none",
            }} />
          </button>
        ))}
      </div>

      {/* Slide Counter */}
      <div style={{
        position: "absolute",
        bottom: "110px",
        right: "48px",
        zIndex: 10,
        color: "#fff",
        fontFamily: "'DM Mono', monospace",
        fontSize: "0.9rem",
        letterSpacing: "0.2em",
      }}>
        <span style={{ color: COLORS.secondary, fontSize: "1.2rem" }}>
          {String(currentSlide + 1).padStart(2, '0')}
        </span>
        <span style={{ color: "rgba(255,255,255,0.3)", margin: "0 8px" }}>/</span>
        <span style={{ color: "rgba(255,255,255,0.5)" }}>
          {String(heroSlides.length).padStart(2, '0')}
        </span>
      </div>

      {/* Main Content */}
      <div style={{
        position: "relative",
        zIndex: 5,
        height: "100%",
        maxWidth: "1400px",
        margin: "0 auto",
        padding: "0 48px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "60px",
      }}>
        {/* Left Content */}
        <div style={{
          flex: "1",
          maxWidth: "650px",
          animation: isAnimating ? "fadeInUp 0.8s ease" : "none",
        }}>
          {/* Tag with Icon */}
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            marginBottom: "25px",
            background: `${COLORS.secondary}15`,
            padding: "8px 16px",
            borderRadius: "40px",
            border: `1px solid ${COLORS.secondary}30`,
            backdropFilter: "blur(10px)",
          }}>
            <span style={{ color: COLORS.secondary, fontSize: "1rem" }}>
              {currentHero.icon}
            </span>
            <span style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "0.7rem",
              color: COLORS.secondary,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}>
              {currentHero.tag}
            </span>
          </div>

          {/* Title */}
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(3rem, 5vw, 5rem)",
            color: "#fff",
            lineHeight: 1.1,
            fontWeight: 800,
            marginBottom: "20px",
            textShadow: "0 2px 20px rgba(0,0,0,0.5)",
          }}>
            {currentHero.title.split(' ').map((word, i, arr) => 
              word === 'Discerning' ? (
                <span key={i}>
                  <em style={{ color: COLORS.secondary }}>Discerning</em>
                  {i < arr.length - 1 ? ' ' : ''}
                </span>
              ) : (
                <span key={i}>
                  {word}
                  {i < arr.length - 1 ? ' ' : ''}
                </span>
              )
            )}
          </h1>

          {/* Subtitle */}
          <p style={{
            color: COLORS.secondary,
            fontSize: "1rem",
            fontFamily: "'DM Mono', monospace",
            letterSpacing: "0.15em",
            marginBottom: "20px",
            textTransform: "uppercase",
          }}>
            {currentHero.subtitle}
          </p>

          {/* Description */}
          <p style={{
            color: "rgba(255,255,255,0.7)",
            fontSize: "1.1rem",
            lineHeight: 1.7,
            marginBottom: "40px",
            maxWidth: "500px",
          }}>
            {currentHero.description}
          </p>

          {/* CTA Buttons */}
          <div style={{ display: "flex", gap: "16px", marginBottom: "60px" }}>
            <button style={{
              padding: "16px 36px",
              background: COLORS.secondary,
              color: COLORS.primary,
              border: "none",
              borderRadius: "50px",
              cursor: "pointer",
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 600,
              fontSize: "0.95rem",
              letterSpacing: "0.06em",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              transition: "all 0.3s ease",
              boxShadow: `0 10px 30px ${COLORS.secondary}40`,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = `0 20px 40px ${COLORS.secondary}60`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = `0 10px 30px ${COLORS.secondary}40`;
            }}
            >
              {currentHero.cta}
              <FaArrowRight size={14} />
            </button>
            
            <button style={{
              padding: "16px 36px",
              background: "transparent",
              color: "#fff",
              border: "2px solid rgba(255,255,255,0.2)",
              borderRadius: "50px",
              cursor: "pointer",
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 500,
              fontSize: "0.95rem",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              transition: "all 0.3s ease",
              backdropFilter: "blur(10px)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = COLORS.secondary;
              e.currentTarget.style.color = COLORS.secondary;
              e.currentTarget.style.background = `${COLORS.secondary}10`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)";
              e.currentTarget.style.color = "#fff";
              e.currentTarget.style.background = "transparent";
            }}
            >
              <FaPlay size={12} />
              Watch Lookbook
            </button>
          </div>

          {/* Stats Grid with React Icons */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "20px",
          }}>
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} style={{
                  background: "rgba(255,255,255,0.03)",
                  backdropFilter: "blur(10px)",
                  padding: "15px",
                  borderRadius: "12px",
                  border: "1px solid rgba(255,255,255,0.05)",
                  textAlign: "center",
                }}>
                  <div style={{
                    color: COLORS.secondary,
                    fontSize: "1.2rem",
                    marginBottom: "8px",
                  }}>
                    <Icon />
                  </div>
                  <p style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "1.3rem",
                    color: "#fff",
                    fontWeight: 700,
                    marginBottom: "4px",
                  }}>
                    {stat.value}
                    {stat.suffix && <span style={{ color: COLORS.secondary, marginLeft: "2px" }}>{stat.suffix}</span>}
                  </p>
                  <p style={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: "0.6rem",
                    color: "rgba(255,255,255,0.5)",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                  }}>{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Content - Feature Cards */}
        <div style={{
          flex: "0.7",
          display: "flex",
          flexDirection: "column",
          gap: "15px",
        }}>
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                style={{
                  background: "rgba(255,255,255,0.03)",
                  backdropFilter: "blur(10px)",
                  padding: "20px",
                  borderRadius: "16px",
                  border: "1px solid rgba(255,255,255,0.05)",
                  display: "flex",
                  alignItems: "center",
                  gap: "20px",
                  transition: "all 0.3s ease",
                  cursor: "default",
                  opacity: 0.9,
                  animation: `slideInRight 0.6s ease ${index * 0.1}s forwards`,
                  transform: "translateX(0)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateX(-10px)";
                  e.currentTarget.style.background = "rgba(255,255,255,0.08)";
                  e.currentTarget.style.borderColor = COLORS.secondary + "30";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateX(0)";
                  e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.05)";
                }}
              >
                <div style={{
                  background: `linear-gradient(135deg, ${COLORS.secondary}30, ${COLORS.secondary}10)`,
                  width: "54px",
                  height: "54px",
                  borderRadius: "16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}>
                  <Icon color={COLORS.secondary} size={26} />
                </div>
                <div>
                  <h4 style={{
                    color: "#fff",
                    fontSize: "1rem",
                    fontWeight: 600,
                    marginBottom: "4px",
                  }}>{feature.title}</h4>
                  <p style={{
                    color: "rgba(255,255,255,0.5)",
                    fontSize: "0.85rem",
                  }}>{feature.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Brand Strip */}
      <div style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 5,
        background: "linear-gradient(90deg, transparent, rgba(0,0,0,0.8), transparent)",
        padding: "20px 0",
        overflow: "hidden",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
      }}>
        <div style={{
          display: "flex",
          gap: "60px",
          animation: "marquee 30s linear infinite",
          whiteSpace: "nowrap",
        }}>
          {featuredBrands.map((brand, index) => (
            <span
              key={index}
              style={{
                color: "rgba(255,255,255,0.2)",
                fontSize: "0.9rem",
                fontWeight: 600,
                letterSpacing: "0.2em",
                fontFamily: "'Outfit', sans-serif",
                transition: "color 0.3s ease",
              }}
              onMouseEnter={(e) => e.target.style.color = COLORS.secondary}
              onMouseLeave={(e) => e.target.style.color = "rgba(255,255,255,0.2)"}
            >
              {brand}
            </span>
          ))}
        </div>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 0.9;
            transform: translateX(0);
          }
        }

        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;