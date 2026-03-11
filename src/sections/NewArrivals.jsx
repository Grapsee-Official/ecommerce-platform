import React from 'react';
import { COLORS } from '../constants/theme';

const NewArrivals = () => {
  const newProducts = [
    {
      name: "Silk Wrap Dress",
      price: 189,
      category: "Dresses",
      image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&q=80",
      description: "Elegant silk dress with a flattering wrap design"
    },
    {
      name: "Leather Tote",
      price: 249,
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80",
      description: "Premium leather tote with gold hardware accents"
    },
    {
      name: "Cashmere Sweater",
      price: 229,
      category: "Knitwear",
      image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&q=80",
      description: "Ultra-soft cashmere in classic crew neck style"
    },
    {
      name: "Tailored Blazer",
      price: 349,
      category: "Outerwear",
      image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&q=80",
      description: "Perfectly tailored blazer with modern fit"
    },
    {
      name: "Linen Pants",
      price: 129,
      category: "Bottoms",
      image: "https://images.unsplash.com/photo-1594938298603-c8148c4bbbf6?w=400&q=80",
      description: "Lightweight linen pants for summer comfort"
    },
    {
      name: "Silk Blouse",
      price: 149,
      category: "Tops",
      image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&q=80",
      description: "Luxurious silk blouse with subtle sheen"
    }
  ];

  return (
    <section style={{
      padding: "80px 48px",
      background: COLORS.background,
      minHeight: "100vh",
    }}>
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
      }}>
        {/* Header */}
        <div style={{
          textAlign: "center",
          marginBottom: "60px",
        }}>
          <div style={{
            display: "inline-block",
            background: `${COLORS.secondary}20`,
            padding: "10px 24px",
            borderRadius: "30px",
            marginBottom: "20px",
            border: `1px solid ${COLORS.secondary}40`,
          }}>
            <span style={{
              color: COLORS.secondary,
              fontFamily: "'DM Mono', monospace",
              fontSize: "0.8rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}>
              Just Arrived
            </span>
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "3.5rem",
            color: COLORS.primary,
            marginBottom: "15px",
          }}>
            New Arrivals
          </h1>
          <p style={{
            color: COLORS.text.secondary,
            fontSize: "1.1rem",
            maxWidth: "600px",
            margin: "0 auto",
            lineHeight: 1.6,
          }}>
            Discover our latest collection of handcrafted pieces designed to elevate your wardrobe with timeless elegance and modern sophistication.
          </p>
        </div>

        {/* Product Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "30px",
          marginBottom: "60px",
        }}>
          {newProducts.map((product, index) => (
            <div key={index} style={{
              background: "#fff",
              borderRadius: "16px",
              overflow: "hidden",
              boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
              transition: "all 0.3s ease",
              position: "relative",
            }}>
              {/* New Tag */}
              <div style={{
                position: "absolute",
                top: "15px",
                left: "15px",
                background: COLORS.secondary,
                color: COLORS.primary,
                padding: "6px 12px",
                borderRadius: "20px",
                fontSize: "0.7rem",
                fontWeight: 600,
                zIndex: 2,
              }}>
                NEW
              </div>

              {/* Image */}
              <div style={{
                height: "300px",
                background: `url(${product.image}) center/cover no-repeat`,
                position: "relative",
              }}>
                <div style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  background: "linear-gradient(to top, rgba(0,0,0,0.7), transparent)",
                  padding: "20px",
                  color: "#fff",
                }}>
                  <span style={{
                    fontSize: "0.8rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    opacity: 0.8,
                  }}>
                    {product.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div style={{
                padding: "25px",
              }}>
                <h3 style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "1.3rem",
                  color: COLORS.primary,
                  marginBottom: "10px",
                }}>
                  {product.name}
                </h3>
                <p style={{
                  color: COLORS.text.secondary,
                  lineHeight: 1.5,
                  marginBottom: "20px",
                }}>
                  {product.description}
                </p>
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}>
                  <span style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "1.5rem",
                    color: COLORS.primary,
                    fontWeight: 600,
                  }}>
                    ${product.price}
                  </span>
                  <button style={{
                    padding: "10px 20px",
                    background: COLORS.secondary,
                    color: COLORS.primary,
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontFamily: "'Outfit', sans-serif",
                    fontWeight: 600,
                    fontSize: "0.9rem",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow = `0 8px 20px ${COLORS.secondary}40`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}>
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Features */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "30px",
          marginBottom: "80px",
        }}>
          {[
            {
              title: "Free Shipping",
              description: "On orders over $150",
              icon: "🚚"
            },
            {
              title: "Easy Returns",
              description: "30-day return policy",
              icon: "🔄"
            },
            {
              title: "Quality Guarantee",
              description: "Crafted to last",
              icon: "✨"
            }
          ].map((feature, index) => (
            <div key={index} style={{
              background: "#fff",
              padding: "30px",
              borderRadius: "16px",
              textAlign: "center",
              boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
            }}>
              <div style={{
                fontSize: "2.5rem",
                marginBottom: "15px",
              }}>
                {feature.icon}
              </div>
              <h4 style={{
                color: COLORS.primary,
                fontSize: "1.2rem",
                marginBottom: "8px",
                fontFamily: "'Playfair Display', serif",
              }}>
                {feature.title}
              </h4>
              <p style={{
                color: COLORS.text.secondary,
                fontSize: "0.9rem",
              }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div style={{
          background: "linear-gradient(135deg, #f0ebe3, #e8e3d8)",
          borderRadius: "16px",
          padding: "60px",
          textAlign: "center",
        }}>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "2.5rem",
            color: COLORS.primary,
            marginBottom: "15px",
          }}>
            Stay Updated
          </h2>
          <p style={{
            color: COLORS.text.secondary,
            fontSize: "1.1rem",
            marginBottom: "30px",
            maxWidth: "600px",
            margin: "0 auto",
          }}>
            Be the first to know about new arrivals, exclusive offers, and style inspiration.
          </p>
          <div style={{
            display: "flex",
            gap: "15px",
            justifyContent: "center",
            flexWrap: "wrap",
            maxWidth: "500px",
            margin: "0 auto",
          }}>
            <input
              type="email"
              placeholder="Your email address"
              style={{
                flex: 1,
                minWidth: "250px",
                padding: "15px 20px",
                borderRadius: "12px",
                border: "1px solid #ddd",
                fontSize: "1rem",
                outline: "none",
              }}
            />
            <button style={{
              padding: "15px 30px",
              background: COLORS.secondary,
              color: COLORS.primary,
              border: "none",
              borderRadius: "12px",
              cursor: "pointer",
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 600,
              fontSize: "1rem",
              transition: "all 0.3s ease",
            }}>
              Subscribe
            </button>
          </div>
          <p style={{
            color: COLORS.text.secondary,
            fontSize: "0.8rem",
            marginTop: "15px",
            opacity: 0.7,
          }}>
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;