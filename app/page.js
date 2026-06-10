"use client";

import { useState } from "react";
import Image from "next/image";

// Reusable SVG Icons for a clean, dependency-free implementation
const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const LotusIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" fill="currentColor" width="32" height="32" xmlns="http://www.w3.org/2000/svg">
    {/* Center Petal */}
    <path d="M50,20 C53,40 53,70 50,85 C47,70 47,40 50,20 Z" />
    {/* Inner Left Petal */}
    <path d="M50,45 C38,50 33,65 37,80 C44,78 48,70 50,60 Z" />
    {/* Inner Right Petal */}
    <path d="M50,45 C62,50 67,65 63,80 C56,78 52,70 50,60 Z" />
    {/* Middle Left Petal */}
    <path d="M50,55 C25,58 18,72 23,85 C35,82 43,74 50,65 Z" />
    {/* Middle Right Petal */}
    <path d="M50,55 C75,58 82,72 77,85 C65,82 57,74 50,65 Z" />
    {/* Base Leaves */}
    <path d="M30,85 C40,92 50,92 50,92 C50,92 60,92 70,85 C60,82 50,85 50,85 C50,85 40,82 30,85 Z" opacity="0.8" />
  </svg>
);

const ArrowRight = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

const YoutubeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
  </svg>
);

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const categories = [
    { id: 1, name: "Ethnic Wear", image: "/images/ethnic_wear.png" },
    { id: 2, name: "Sarees", image: "/images/sarees.png" },
    { id: 3, name: "Casual Saree", image: "/images/casual_wear.png" },
    { id: 4, name: "Festive Collection", image: "/images/festive_collection.png" },
  ];

  const usps = [
    {
      title: "Premium Quality",
      desc: "Finest fabrics & attention to detail",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
        </svg>
      )
    },
    {
      title: "Timeless Designs",
      desc: "Traditional craftsmanship with modern elegance",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <polyline points="12 6 12 12 16 14"></polyline>
        </svg>
      )
    },
    {
      title: "Made for Celebrations",
      desc: "Perfect for weddings, festivals & occasions",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z"></path>
          <path d="M12 6v12"></path>
          <path d="M8 10h8"></path>
        </svg>
      )
    },
    {
      title: "Heritage Craft",
      desc: "Lovingly handloomed by master weavers",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
          <path d="M2 12h20"></path>
        </svg>
      )
    }
  ];

  return (
    <>
      {/* Header & Navigation */}
      <header className="header">
        <div className="navbar">
          {/* Logo Brand */}
          <div className="nav-brand" style={{ position: 'relative', height: '60px', width: '142px' }}>
            <Image
              src="/images/logo_cropped.png"
              alt="Sangliwala Showroom Logo"
              fill
              style={{ objectFit: 'contain', objectPosition: 'left' }}
              priority
            />
          </div>

          {/* Navigation Links */}
          <nav className="nav-links">
            <a href="#home" className="nav-link active">Home</a>
            <a href="#collections" className="nav-link">Collections</a>
            <a href="#about-us" className="nav-link">Our Story</a>
            <a href="#footer" className="nav-link">Contact</a>
          </nav>

          {/* Nav Actions */}
          <div className="nav-actions">
            <button className="nav-action-btn" aria-label="Search">
              <SearchIcon />
            </button>
            
            {/* Mobile Hamburger toggle */}
            <div className="mobile-nav-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              <span style={{ transform: mobileMenuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none' }}></span>
              <span style={{ opacity: mobileMenuOpen ? 0 : 1 }}></span>
              <span style={{ transform: mobileMenuOpen ? 'rotate(-45deg) translate(6px, -6px)' : 'none' }}></span>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div style={{
            position: 'absolute',
            top: '90px',
            left: 0,
            width: '100%',
            backgroundColor: 'var(--color-cream)',
            borderBottom: '1px solid var(--color-border)',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            zIndex: 98,
            boxShadow: '0 10px 20px rgba(0,0,0,0.05)'
          }}>
            <a href="#home" onClick={() => setMobileMenuOpen(false)} className="nav-link active">Home</a>
            <a href="#collections" onClick={() => setMobileMenuOpen(false)} className="nav-link">Collections</a>
            <a href="#about-us" onClick={() => setMobileMenuOpen(false)} className="nav-link">Our Story</a>
            <a href="#footer" onClick={() => setMobileMenuOpen(false)} className="nav-link">Contact</a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="hero-section" id="home">
        <div className="hero-expanded-image" aria-hidden="true">
          <div className="hero-expanded-image-frame">
            <Image
              src="/images/IMG_1307.jpg"
              alt=""
              fill
              className="hero-expanded-img"
              priority
              sizes="(max-width: 1024px) 100vw, 74vw"
            />
            <div className="hero-expanded-image-tint"></div>
          </div>
        </div>

        <div className="container">
          <div className="hero-container">
            {/* Hero Left Content */}
            <div className="hero-content">
              <div style={{ position: 'relative', height: '135px', width: '320px', marginBottom: '12px' }}>
                <Image
                  src="/images/logo_cropped.png"
                  alt="Sangliwala Showroom Logo"
                  fill
                  style={{ objectFit: 'contain', objectPosition: 'left' }}
                  priority
                />
              </div>
              
              <div className="hero-divider">
                <span></span>
              </div>

              <h2 className="hero-title" style={{ 
                fontFamily: 'var(--font-logo)', 
                fontSize: '52px', 
                fontWeight: '900',
                lineHeight: '1.2', 
                marginBottom: '16px',
                background: 'linear-gradient(135deg, #FFE0B2 0%, #D4AF37 50%, #9A6F0F 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                WebkitTextStroke: '1px #D4AF37',
                display: 'inline-block'
              }}>
                लग्नाच्या बस्त्याचे माहेरघर..!
              </h2>
        
              <p className="hero-description">
                Premium luxury silk sarees and ethnic wear crafted with timeless artistry for every milestone and celebration.
              </p>
              
              <a href="#collections" className="btn btn-primary">
                Explore Collection <ArrowRight />
              </a>
            </div>

            <div className="hero-visual-space" aria-hidden="true"></div>
          </div>
        </div>

        {/* Wavy bottom divider and decorative lotus badge */}
        <div className="hero-wave-wrapper">
          <svg className="hero-wave-svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path className="hero-wave-path" d="M0,0 C300,90 900,90 1200,0 L1200,120 L0,120 Z"></path>
          </svg>
          <div className="hero-lotus-badge">
            <LotusIcon className="hero-lotus-icon" />
          </div>
        </div>
      </section>

      {/* USPS Section */}
      <section className="usps-section">
        <div className="container">
          <div className="usps-grid">
            {usps.map((item, index) => (
              <div key={index} className="usp-item">
                <div className="usp-badge">
                  {item.icon}
                </div>
                <h3 className="usp-title">{item.title}</h3>
                <p className="usp-description">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shop By Category Section */}
      <section className="section-spacing" id="collections">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Shop By Category</h2>
            <div className="section-title-divider">
              <span></span>
            </div>
          </div>

          <div className="category-grid">
            {categories.map((cat) => (
              <div key={cat.id} className="category-card">
                <div className="category-image-container">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    style={{ objectFit: "cover" }}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 22vw"
                  />
                </div>
                <div className="category-overlay">
                  <h3 className="category-name">
                    {cat.name} <ArrowRight />
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banner Section */}
      <section className="promo-section">
        <div className="container">
          <div className="promo-banner">
            <div className="promo-inner">
              <div className="promo-content">
                <span className="promo-label">New Collection</span>
                <h2 className="promo-title">Celebrate in Sangliwala Style</h2>
                <p className="promo-desc">
                  Explore our latest collection of heritage sarees, meticulously handwoven for weddings, festivals, and life&apos;s most unforgettable moments.
                </p>
                <a href="#sarees" className="btn btn-primary">
                  Explore Collection <ArrowRight />
                </a>
              </div>
              <div className="promo-image-wrapper">
                <Image
                  src="/images/promo_fabric.png"
                  alt="Premium Folded Silk Sarees Flatlay"
                  fill
                  style={{ objectFit: "cover" }}
                  sizes="(max-width: 1024px) 100vw, 35vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Story Section */}
      <section className="story-section" id="about-us">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Our Story</span>
            <h2 className="section-title">Rooted in Tradition, Designed for Today</h2>
            <div className="section-title-divider">
              <span></span>
            </div>
            <p className="story-intro">
              Established in 1990, Sangliwala Showroom has proudly served more than a million customers across generations. We are a celebration of heritage, legacy, and craftsmanship — combining age-old weaving secrets with contemporary style.
            </p>
          </div>

          <div className="story-stats-grid">
            <div className="story-stat">
              <div className="story-stat-number">1990</div>
              <div className="story-stat-divider"></div>
              <div className="story-stat-label">Established</div>
              <div className="story-stat-desc">Over three decades of weaving tradition in Akola</div>
            </div>
            <div className="story-stat">
              <div className="story-stat-number">1M<span className="story-stat-plus">+</span></div>
              <div className="story-stat-divider"></div>
              <div className="story-stat-label">Happy Customers</div>
              <div className="story-stat-desc">Trust built one saree, one family at a time</div>
            </div>
            <div className="story-stat">
              <div className="story-stat-number">35<span className="story-stat-plus">+</span></div>
              <div className="story-stat-divider"></div>
              <div className="story-stat-label">Years of Craft</div>
              <div className="story-stat-desc">Master weavers preserving heritage techniques</div>
            </div>
            <div className="story-stat">
              <div className="story-stat-number">500<span className="story-stat-plus">+</span></div>
              <div className="story-stat-divider"></div>
              <div className="story-stat-label">Unique Designs</div>
              <div className="story-stat-desc">Curated collections for every occasion</div>
            </div>
          </div>

          <div className="story-banner">
            <div className="story-inner">
              <div className="story-content">
                <h3 className="story-banner-title">A Legacy Woven Through Generations</h3>
                <p className="story-text">
                  Every thread at Sangliwala carries a story. From the looms of master weavers to the wardrobe of our customers, our journey has been guided by a single promise — to bring you heritage clothing that feels distinctively yours.
                </p>
                <button className="btn btn-light-outline">
                  Visit Our Showroom <ArrowRight />
                </button>
              </div>
              <div className="story-image-wrapper">
                <Image
                  src="/images/IMG_1307.jpg"
                  alt="Sangliwala Showroom Heritage Shop Front"
                  fill
                  style={{ objectFit: "cover" }}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="footer" id="footer">
        <div className="container">
          <div className="footer-grid">
            {/* Column 1: Brand Info */}
            <div className="footer-col" style={{ gridColumn: 'span 2' }}>
              <div style={{ backgroundColor: 'var(--color-cream)', padding: '10px 16px', borderRadius: '8px', border: '1px solid var(--color-gold)', display: 'inline-block', width: 'fit-content' }}>
                <div style={{ position: 'relative', height: '50px', width: '120px' }}>
                  <Image
                    src="/images/IMG_1288.jpg"
                    alt="Sangliwala Showroom Logo"
                    fill
                    style={{ objectFit: 'contain' }}
                  />
                </div>
              </div>
              <p style={{ fontSize: '13px', color: 'rgba(253,251,247,0.75)', lineHeight: '1.6', marginTop: '8px', maxWidth: '300px' }}>
                Crafting fine silk weaves, sarees, and heritage clothing that celebrates our cultural legacy with unmatched distinction since generations.
              </p>
              <div className="footer-socials">
                <a className="footer-social-btn" aria-label="Facebook" href="https://www.facebook.com/share/17whwAU1T6/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer">
                  <FacebookIcon />
                </a>
                <a className="footer-social-btn" aria-label="Instagram" href="https://www.instagram.com/sangliwalashowroom_akola?igsh=MmsxZmtkc2cyNDM2&utm_source=qr" target="_blank" rel="noopener noreferrer">
                  <InstagramIcon />
                </a>
                <a className="footer-social-btn" aria-label="YouTube" href="https://youtube.com/@sangliwalashowroomakola?si=BdNAN1rif_-p5Jj4" target="_blank" rel="noopener noreferrer">
                  <YoutubeIcon />
                </a>
              </div>
            </div>

            {/* Column 2: Collections */}
            <div className="footer-col">
              <h4 className="footer-col-title">Collections</h4>
              <div className="footer-links">
                <a className="footer-link" href="#collections">Ethnic Wear</a>
                <a className="footer-link" href="#collections">Sarees</a>
                <a className="footer-link" href="#collections">Casual Sarees</a>
                <a className="footer-link" href="#collections">Festive Collection</a>
              </div>
            </div>

            {/* Column 3: Store Info */}
            <div className="footer-col" style={{ minWidth: '220px' }}>
              <h4 className="footer-col-title">Store Info</h4>
              <p style={{ fontSize: '13px', color: 'rgba(253,251,247,0.75)', lineHeight: '1.6' }}>
                <strong>Address:</strong><br />
                BASAM STAND, Baid Pura,<br />
                Akola, Maharashtra 444001
              </p>
              <p style={{ fontSize: '13px', color: 'rgba(253,251,247,0.75)', lineHeight: '1.6', marginTop: '8px' }}>
                <strong>Hours:</strong><br />
                10am - 8pm Daily
              </p>
              <p style={{ fontSize: '13px', color: 'rgba(253,251,247,0.75)', lineHeight: '1.6', marginTop: '8px' }}>
                <strong>Phone:</strong><br />
                <a href="tel:9637264949" style={{ color: 'var(--color-gold-light)', textDecoration: 'underline' }}>963 726 4949</a>
              </p>
            </div>

          </div>

          {/* Footer Bottom */}
          <div className="footer-bottom">
            <span>© 2026 Sangliwala. All Rights Reserved.</span>
            <div className="footer-bottom-links">
              <a className="footer-bottom-link">Terms & Conditions</a>
              <a className="footer-bottom-link">Privacy Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
