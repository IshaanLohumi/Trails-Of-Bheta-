import React from 'react';

// Reuse your existing logo asset if you have one, otherwise swap this path.
// e.g. import logoMark from '../assets/Logo-Mark.png';

export default function Footer() {
  const exploreLinks = [
    { label: 'Home', href: '#' },
    { label: 'Our Rooms', href: '#rooms-section' },
    { label: 'Experiences', href: '#life-at-bheta-section' },
    { label: 'Dining', href: '#' },
    { label: 'Gallery', href: '#' },
    { label: 'Contact', href: '#reach-section' },
  ];

  return (
    <footer style={styles.footerRoot}>
  <style>
    {`
            @media (max-width: 768px) {
        .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 36px !important;
            text-align: center !important;   /* was left */
        }
        .footer-brand-col {
            align-items: center !important;   /* was flex-start */
        }
        .footer-links-col {
            align-items: center !important;   /* new */
        }
        .footer-contact-item {
            justify-content: center !important;   /* new */
            text-align: left !important;          /* keep text itself readable */
        }
        .footer-bottom-bar {
            flex-direction: column !important;
            gap: 8px !important;
        }
        .footer-bottom-divider {
            display: none !important;
        }
        .footer-location-banner {
            padding: 50px 20px !important;
        }
        .footer-location-heading {
            font-size: 1.9rem !important;
        }
        .footer-main {
            padding: 50px 20px 30px 20px !important;
        }
        .reception-fab {
            padding: 12px 16px !important;
            font-size: 0.8rem !important;
        }
        }
        /* ADD THIS INSIDE YOUR EXISTING STYLES TAG RULES */
        .floating-reception-btn {
          transition: all 0.3s cubic-bezier(0.25, 1, 0.5, 1) !important;
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.4);
        }
        .floating-reception-btn:hover {
          transform: translateY(-4px) scale(1.03);
          background-color: #22c55e !important; /* Changes to highlight green on mouse hover */
          color: #141a16 !important;
        }
        @media (max-width: 600px) {
          /* Shrink label on small mobile views to keep the UI footprint tiny */
          .floating-reception-btn span {
            display: none !important;
          }
          .floating-reception-btn {
            padding: 16px !important;
            border-radius: 50% !important;
            bottom: 20px !important;
            right: 20px !important;
          }
        }
    `}
  </style>

      {/* ==================== LOCATION BANNER ==================== */}
      <div className="footer-location-banner" style={styles.locationBanner}>
        <h2 className="footer-location-heading" style={styles.locationHeading}>View our Location</h2>

        <a
          href="https://www.google.com/maps/place/Trails+of+Bheta/@29.8822972,79.5971588,17z/data=!3m1!4b1!4m9!3m8!1s0x39a74f6ebfb8073b:0x873bfefa9d555b7!5m2!4m1!1i2!8m2!3d29.8822972!4d79.5997337!16s%2Fg%2F11mxnbhczh?entry=ttu&g_ep=EgoyMDI2MDcwNi4wIKXMDSoASAFQAw%3D%3D"
          target="_blank"
          rel="noreferrer"
          style={styles.mapButton}
        >
          <PinIcon size={16} color="#8ca393" />
          View on Google Maps
        </a>
      </div>

      {/* ==================== MAIN FOOTER ==================== */}
      // Main footer wrapper div
        <div className="footer-main" style={styles.mainFooter}>

        // Footer grid div
        <div className="footer-grid" style={styles.footerGrid}>

          {/* Brand Column */}
          <div className="footer-brand-col" style={styles.brandColumn}>
            <PineconeIcon size={44} color="#F9F6F0" />
            <h3 style={styles.brandName}>TRAILS OF<br />BHETA</h3>
            <div style={styles.socialRow}>
              <a href="#" aria-label="Instagram" style={styles.socialIconBtn}>
                <InstagramIcon size={18} color="#F9F6F0" />
              </a>
              <a href="#" aria-label="Facebook" style={styles.socialIconBtn}>
                <FacebookIcon size={18} color="#F9F6F0" />
              </a>
              <a href="#" aria-label="Pinterest" style={styles.socialIconBtn}>
                <PinterestIcon size={18} color="#F9F6F0" />
              </a>
            </div>
          </div>

          {/* Explore Column */}
          <div className="footer-links-col" style={styles.linksColumn}>
            <h4 style={styles.columnHeading}>Explore</h4>
            <ul style={styles.linkList}>
              {exploreLinks.map((link) => (
                <li key={link.label} style={styles.linkItem}>
                  <a href={link.href} style={styles.linkAnchor}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="footer-links-col" style={styles.linksColumn}>
            <h4 style={styles.columnHeading}>Contact Us</h4>
            <ul style={styles.contactList}>
              <li className="footer-contact-item" style={styles.contactItem}>

                <PinIcon size={16} color="#8ca393" />
                <span style={styles.contactText}>
                  Location: Trails of Bheta,<br />Gomern, NA 93656
                </span>
              </li>
              <li className="footer-contact-item" style={styles.contactItem}>
                <PhoneIcon size={16} color="#8ca393" />
                <span style={styles.contactText}>
                  Phone:<br />+(351) 255-7780
                </span>
              </li>
              <li className="footer-contact-item" style={styles.contactItem}>
                <MailIcon size={16} color="#8ca393" />
                <span style={styles.contactText}>
                  Email:<br />emilu@trailsofbheta.com
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom-bar" style={styles.bottomBar}>
          <span>© 2026 Trails of Bheta. All rights reserved.</span>
          <span className="footer-bottom-divider" style={styles.bottomDivider}>|</span>
          <a href="#" style={styles.bottomLink}>Terms &amp; Conditions</a>
          <span className="footer-bottom-divider" style={styles.bottomDivider}>|</span>
          <a href="#" style={styles.bottomLink}>Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
}

/* ==================== INLINE ICONS ==================== */
/* Simple, dependency-free SVGs so you don't need to install an icon library. */

function PinIcon({ size = 16, color = '#8ca393' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function PhoneIcon({ size = 16, color = '#8ca393' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function MailIcon({ size = 16, color = '#8ca393' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 6-10 7L2 6" />
    </svg>
  );
}

function InstagramIcon({ size = 18, color = '#F9F6F0' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill={color} stroke="none" />
    </svg>
  );
}

function FacebookIcon({ size = 18, color = '#F9F6F0' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M13.5 22v-8.5h2.85l.43-3.31H13.5V8.05c0-.96.27-1.61 1.64-1.61h1.75V3.49C16.56 3.42 15.52 3.34 14.3 3.34c-2.53 0-4.26 1.54-4.26 4.38v2.44H7.19v3.31h2.85V22h3.46z" />
    </svg>
  );
}

function PinterestIcon({ size = 18, color = '#F9F6F0' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.63 7.87 6.35 9.34-.09-.79-.17-2.01.03-2.87.19-.79 1.23-5.01 1.23-5.01s-.31-.63-.31-1.55c0-1.46.85-2.55 1.9-2.55.9 0 1.33.67 1.33 1.48 0 .9-.57 2.25-.87 3.5-.25 1.05.52 1.9 1.55 1.9 1.86 0 3.29-1.96 3.29-4.79 0-2.5-1.8-4.25-4.37-4.25-2.98 0-4.72 2.23-4.72 4.54 0 .9.34 1.86.78 2.39a.31.31 0 0 1 .07.3c-.08.32-.25 1.01-.29 1.15-.04.19-.15.23-.35.14-1.31-.61-2.13-2.51-2.13-4.04 0-3.29 2.39-6.31 6.89-6.31 3.62 0 6.43 2.58 6.43 6.03 0 3.6-2.27 6.5-5.42 6.5-1.06 0-2.05-.55-2.39-1.2l-.65 2.48c-.24.91-.87 2.05-1.3 2.75.98.3 2.02.47 3.1.47 5.52 0 10-4.48 10-10S17.52 2 12 2z" />
    </svg>
  );
}

function PineconeIcon({ size = 44, color = '#F9F6F0' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.3">
      <path d="M12 2v20" />
      <path d="M8 4.5c1.2.9 2.8.9 4 0M6.5 7.5c1.7 1.1 3.6 1.1 5.5.6 1.9.5 3.8.5 5.5-.6M5.5 11c2 1.2 4.2 1.2 6.5.6 2.3.6 4.5.6 6.5-.6M6 14.5c1.8 1.1 3.9 1.1 6 .5 2.1.6 4.2.6 6-.5M7.5 18c1.3.9 2.9.9 4.5.4 1.6.5 3.2.5 4.5-.4M9 21c.9.6 2 .6 3 0 1 .6 2.1.6 3 0" />
    </svg>
  );
}
/* ==================== STYLES ==================== */

const styles = {
  footerRoot: {
    width: '100%',
    fontFamily: '-apple-system, sans-serif',
    marginTop: 'auto',
  },

  // Cream "View our Location" banner
  locationBanner: {
    backgroundColor: '#F3EEDD',
    padding: '70px 24px',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '28px',
  },
  locationHeading: {
    fontFamily: '"Playfair Display", serif',
    fontSize: '2.4rem',
    fontWeight: '400',
    color: '#1A3322',
    margin: 0,
  },
  mapButton: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '10px',
    padding: '14px 28px',
    borderRadius: '30px',
    border: '1.5px solid #1A3322',
    color: '#1A3322',
    textDecoration: 'none',
    fontSize: '0.95rem',
    fontWeight: '500',
    transition: 'all 0.25s ease',
    backgroundColor: 'transparent',
  },

  // Dark green main footer
  mainFooter: {
    backgroundColor: '#141a16',
    padding: '70px 24px 30px 24px',
  },
  footerGrid: {
    maxWidth: '1100px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: '1.2fr 1fr 1.3fr',
    gap: '40px',
    paddingBottom: '50px',
    borderBottom: '1px solid rgba(255,255,255,0.08)',
  },

  brandColumn: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '10px',
  },
  brandName: {
    fontFamily: '"Playfair Display", serif',
    fontSize: '1.5rem',
    fontWeight: '400',
    color: '#F9F6F0',
    lineHeight: '1.3',
    margin: '4px 0 6px 0',
    letterSpacing: '1px',
  },
  socialRow: {
    display: 'flex',
    gap: '12px',
    marginTop: '6px',
  },
  socialIconBtn: {
  width: '38px',
  height: '38px',
  borderRadius: '50%',
  border: '1px solid rgba(249,246,240,0.3)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  textDecoration: 'none',
  flexShrink: 0,   // ← added
},

linksColumn: {
  display: 'flex',
  flexDirection: 'column',
  textAlign: 'left',
  minWidth: 0,   // ← added
},
  columnHeading: {
    fontFamily: '"Playfair Display", serif',
    fontSize: '1.3rem',
    fontWeight: '400',
    color: '#F9F6F0',
    margin: '0 0 18px 0',
  },
  linkList: {
    listStyle: 'none',
    margin: 0,
    padding: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  linkItem: {
    fontSize: '0.95rem',
  },
  linkAnchor: {
    color: '#c9d3ca',
    textDecoration: 'none',
  },

  contactList: {
    listStyle: 'none',
    margin: 0,
    padding: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '18px',
  },
  contactItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
  },
  contactText: {
  fontSize: '0.92rem',
  color: '#c9d3ca',
  lineHeight: '1.5',
  wordBreak: 'break-word',   // ← added
},

  bottomBar: {
    maxWidth: '1100px',
    margin: '0 auto',
    paddingTop: '24px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '10px',
    fontSize: '0.82rem',
    color: '#8ca393',
  },
  bottomDivider: {
    color: '#4a5750',
  },
  bottomLink: {
    color: '#8ca393',
    textDecoration: 'none',
  },
};