import React, { useState, useEffect } from 'react';

// Core Background Slide Loop Assets
import bhetaHome from '../assets/Bheta-Homepage.jpg';
import slide1 from '../assets/Slideshow-1.jpeg';
import slide2 from '../assets/Slideshow-2.jpeg';
import slide3 from '../assets/Slideshow-3.jpeg';
import slide4 from '../assets/Slideshow-4.jpeg';
import slide5 from '../assets/Slideshow-5.jpeg';
import slide6 from '../assets/Slideshow-6.jpg';
import slide7 from '../assets/Slideshow-7.jpg';
import slide8 from '../assets/Slideshow-8.jpg';
import slide9 from '../assets/Slideshow-9.jpg';

// Specific Production Room Media Assets
import familyMain from '../assets/Family Room.jpg';
import familyWindow from '../assets/Family room window view.jpeg';
import familyOutside from '../assets/Family room outside view.jpeg';
import familyWash from '../assets/Family Room washroom.jpeg';
import standardMain from '../assets/Standard Room.jpg';
import standardWindow from '../assets/Standard room window view.jpg';
import standardBalcony from '../assets/Standard room balcony.jpeg';
import washroomPic from '../assets/Washroom pic.jpg';
import normalMain from '../assets/Normal room.jpg';
import normalWindow from '../assets/Normal room window view.jpg';

// Import Treks and Road Trips Card Images
import trekGolu from '../assets/Bheta Treck 1.jpg';
import trekRiver from '../assets/Bheta Treck 2.jpg';
import trekPoly from '../assets/Bheta Treck 3.jpg';
import trekCanal from '../assets/Bheta Treck 4.jpg';

import roadalmora from '../assets/Almora-Trip.jpg';
import roadauli from '../assets/Auli-Trip.jpg';
import roadkausani from '../assets/Kausani-Trip.jpg';
import roadnainital from '../assets/Nainital-Trip.jpg';
import roadranikhet from '../assets/Ranikhet-Trip.jpg';
import roadkainchidham from '../assets/Kainchidham-Trip.jpg';

import viewalmora from "../assets/Almora-View.jpg";
import viewkausani from "../assets/Kausani-View.jpg";
import viewnainital from "../assets/Nainital-View.jpg";
import viewdehradun from "../assets/Deheradun-View.jpg";
import viewranikhet from "../assets/Ranikhet-View.jpg";
import viewkainchidham from "../assets/Kainchidham-View.jpg";

// Import How to reach us maps
import mapKathgodam from '../assets/Kathgodam-Route.jpg';
import mapPantnagar from '../assets/Pantnagar-Route.jpg';
import mapBaijnath from '../assets/Baijnath-Route.jpg';
import mapDelhi from '../assets/New Delhi-Route.jpg';

// Import for Avatar
import avatar from '../assets/trails-avatar.png';

// Import OnlineReception component
import OnlineReception from './OnlineReception';

// Footer
import Footer from './Footer';

// REPLACE THE OLD RotatingGallery FUNCTION WITH THIS:
function RotatingGallery({ images, altPrefix, interval = 6000 }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, interval);
    return () => clearInterval(timer);
  }, [images.length, interval]);

  // Map out exactly which images should occupy which slots in real-time
  const nextIndex1 = (activeIndex + 1) % images.length;
  const nextIndex2 = (activeIndex + 2) % images.length;

  return (
    <div className="experience-gallery-container">
      <div className="gallery-position-wrapper">
        {images.map((img, idx) => {
          // Dynamically compute the current rendering structural role of each image
          let activeClass = "gallery-hidden";
          if (idx === activeIndex) activeClass = "gallery-main";
          else if (idx === nextIndex1) activeClass = "gallery-sub-top";
          else if (idx === nextIndex2) activeClass = "gallery-sub-bottom";

          return (
            <img
              key={idx}
              src={img}
              alt={`${altPrefix} slide ${idx}`}
              className={`gallery-asset ${activeClass}`}
            />
          );
        })}
      </div>
    </div>
  );
}

export default function Hero() {
  const backgroundImages = [
    bhetaHome, slide1, slide2, slide3, slide4,
    slide5, slide6, slide7, slide8, slide9
  ];

  const [currentIdx, setCurrentIdx] = useState(0);

  // Add these inside your Hero function right next to other useState states:
  const [activeTrek, setActiveTrek] = useState(0);
  const [activeRoadtrip, setActiveRoadtrip] = useState(0);

  // Lists containing titles, specific descriptions, and dedicated graphics
  const trekLocations = [
    { title: "Golu Mandir Trek", desc: "Explore serene trails through the pristine woods.", img: trekGolu },
    { title: "River Pool Trek", desc: "Visit a historic 9th-century Himalayan stone temple.", img: trekRiver },
    { title: "Polytechnic Trek", desc: "Witness breathtaking, unobstructed mountain peaks at dawn.", img: trekPoly },
    { title: "Canal Trek", desc: "Discover a hidden canal path with lush greenery and wildlife.", img: trekCanal }
  ];

  const roadtripLocations = [
    { title: "Almora", desc: "Cruise through alpine roads down to hidden glacial water pools.", img: roadalmora },
    { title: "Kausani", desc: "Wind through deep valleys to sacred structures on the edge.", img: roadkausani },
    { title: "Nainital", desc: "Discover untouched pristine falls hidden deep within valleys.", img: roadnainital },
    { title: "Ranikhet", desc: "Experience quaint villages nestled in lush green valleys.", img: roadranikhet },
    { title: "Kainchi Dham", desc: "Visit ancient temples and spiritual sites along the route.", img: roadkainchidham },
    { title: "Auli", desc: "Visit scenic mountain meadows and adventure trails.", img: roadauli },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIdx((prevIdx) => (prevIdx + 1) % backgroundImages.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [backgroundImages.length]);

  const ROOM_DATA = [
    {
      id: 'penthouse',
      name: 'Penthouse Deluxe',
      price: 'Rs: 3000',
      meta: 'Max 4 Guests • King Bed & Bunk Bed • Private Balcony',
      desc: 'Wake up right level with the forest canopy. Features sweeping valley views and a cozy interior.',
      thumbnails: [familyMain, familyWindow, familyOutside, familyWash]
    },
    {
      id: 'standard',
      name: 'Standard Deluxe',
      price: 'Rs: 2000',
      meta: 'Max 2 Guests • King Bed • Shared Balcony',
      desc: 'Wake up with a refreshing view of the mountains. Features sweeping valley views and a cozy interior.',
      thumbnails: [standardMain, standardWindow, standardBalcony, washroomPic]
    },
    {
      id: 'normal',
      name: 'Standard Room',
      price: 'Rs: 2000',
      meta: 'Max 2 Guests • Queen Bed • Easy Access',
      desc: 'Wake up with a refreshing view of the yard with a backdrop of mountains. Cozy room with a homely vibe.',
      thumbnails: [normalMain, normalWindow, washroomPic]
    }
    
  ];

  const [activeImages, setActiveImages] = useState({
    penthouse: 0,
    standard: 0,
    normal: 0
  });

  const [showReception, setShowReception] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState('');

  const handleThumbnailClick = (roomId, index) => {
    setActiveImages((prev) => ({
      ...prev,
      [roomId]: index
    }));
  };

  const handleOpenReception = (e) => {
    e.preventDefault();
    setShowReception(true);
  };

  const handleOpenBooking = (roomName) => {
    setSelectedRoom(roomName);
    setIsPopupOpen(true);
  };

  const handleCloseBooking = () => {
    setIsPopupOpen(false);
    setSelectedRoom('');
  };

  const handleCheckRooms = (e) => {
    e.preventDefault();
    document.getElementById('about-section')?.scrollIntoView({ behavior: 'smooth' });
  };
  const routeData = [
    {
      id: 'kathgodam',
      hub: 'From Kathgodam Station',
      sub: 'Nearest Railway Station',
      distance: '153 km • 6 hours',
      // Swap out with your actual route asset map or map components later
      mapImg: mapKathgodam
    },
    {
      id: 'pantnagar',
      hub: 'From Pantnagar Airport',
      sub: 'Nearest Airport',
      distance: '179 km • 6.5 hours',
      mapImg: mapPantnagar
    },
    {
      id: 'baijnath',
      hub: 'From Baijnath Center',
      sub: 'Nearest Helipad',
      distance: '5.6 km • 15 mins',
      mapImg: mapBaijnath
    },
    {
      id: 'delhi',
      hub: 'From New Delhi',
      distance: '432 km • 10 hours',
      mapImg: mapDelhi
    }
  ];

  const [activeRoute, setActiveRoute] = useState(0);

  const googleReviews = [
    { text: "An absolute gem! Nestled in serene surroundings, it offers breathtaking views and a perfect escape. The rooms are clean and beautifully maintained.", author: "- Saurabh S." },
    { text: "The hospitality here is top-notch. Fresh local ingredients and traditional home-cooked meals were incredibly delicious.", author: "- Megha T." },
    { text: "Sitting on the peaceful terrace watching the morning mist rise over the valley while sipping hot tea was pure magic.", author: "- Amit K." },
    { text: "Exceptional service and a serene atmosphere. It truly feels like a boutique sanctuary in the mountains.", author: "- Divya J." }
  ];

  // Rotating gallery image sets per section.
  // Some images are reused across sections since there are only a handful of
  // Slideshow assets imported right now — swap these arrays for real distinct
  // photos per section whenever you have more to work with.
  const lifeGalleryImages = [slide1, slide2, slide3, slide4, slide5, slide6, slide7, slide8, slide9];
  const treksGalleryImages = [trekGolu, trekRiver, trekPoly, trekCanal];
  const roadtripsGalleryImages = [viewalmora, viewkausani, viewnainital, viewdehradun, viewranikhet, viewkainchidham];

  return (
    <div style={{ backgroundColor: '#141a16', width: '100%', minHeight: '100vh', display: 'flex', flexDirection: 'column', overflowX: 'hidden' }}>

      <style>
        {`
        @keyframes kenBurnsEffect {
          0% { transform: scale(1.02); }
          50% { transform: scale(1.10) translate(-0.5%, -0.5%); }
          100% { transform: scale(1.02); }
        }
        .btn-ghost { color: #F9F6F0; border: 2px solid #F9F6F0; background: transparent; }
        .btn-ghost:hover { background-color: rgba(249, 246, 240, 0.15); transform: translateY(-2px); }
        .btn-primary { background-color: #1A3322; color: #F9F6F0; border: 2px solid #1A3322; }
        .btn-primary:hover { background-color: #122418; border-color: #122418; transform: translateY(-2px); }

        @keyframes tickerLoop {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .ticker-track { display: flex; width: max-content; animation: tickerLoop 40s linear infinite; }

        .thumbnail-btn {
          border: 2px solid transparent;
          transition: all 0.2s ease;
        }
        .thumbnail-btn.active {
          border-color: #22c55e !important;
        }

        .experience-row {
          display: flex;
          align-items: center;
          gap: 60px;
        }
        .experience-row-reverse {
          flex-direction: row-reverse;
        }
        .experience-col {
          flex: 1;
        }
        .experience-img {
          width: 100%;
          height: 380px;
          object-fit: cover;
          border-radius: 16px;
          border: 1px solid rgba(255, 255, 255, 0.04);
        }

        /* ==================== REVISED GALLERY ENGINE ==================== */
        .experience-gallery-container {
          width: 100%;
          height: 380px;
          position: relative;
          overflow: hidden;
          display: block;
        }
        .gallery-position-wrapper {
          position: relative;
          width: 100%;
          height: 100%;
        }
        .gallery-asset {
          position: absolute;
          object-fit: cover;
          transition: transform 1.2s cubic-bezier(0.4, 0, 0.2, 1), 
                      width 1.2s cubic-bezier(0.4, 0, 0.2, 1), 
                      height 1.2s cubic-bezier(0.4, 0, 0.2, 1), 
                      top 1.2s cubic-bezier(0.4, 0, 0.2, 1), 
                      left 1.2s cubic-bezier(0.4, 0, 0.2, 1), 
                      opacity 1.2s linear;
          opacity: 0;
          pointer-events: none;
        }

        /* Desktop Configurations */
        .gallery-asset.gallery-main {
          left: 0;
          top: 0;
          width: calc(66.66% - 8px);
          height: 100%;
          border-radius: 16px;
          opacity: 1;
          z-index: 3;
          transform: scale(1);
        }
        .gallery-asset.gallery-sub-top {
          left: calc(66.66% + 4px);
          top: 0;
          width: calc(33.33% - 4px);
          height: calc(50% - 6px);
          border-radius: 12px;
          opacity: 1;
          z-index: 2;
          transform: scale(1);
        }
        .gallery-asset.gallery-sub-bottom {
          left: calc(66.66% + 4px);
          top: calc(50% + 6px);
          width: calc(33.33% - 4px);
          height: calc(50% - 6px);
          border-radius: 12px;
          opacity: 1;
          z-index: 1;
          transform: scale(1);
        }
        .gallery-asset.gallery-hidden {
          left: 0;
          top: 0;
          width: calc(66.66% - 8px);
          height: 100%;
          transform: scale(0.9);
          opacity: 0;
          z-index: 0;
        }

        /* ==================== GLOBAL MEDIA QUERIES ==================== */
        @media (max-width: 992px) {
          .rooms-grid { grid-template-columns: 1fr !important; max-width: 580px !important; margin: 0 auto; }
        }
        
        @media (max-width: 768px) {
          .brand-title { font-size: 2.25rem !important; }
          .button-group { flex-direction: column !important; width: 100%; gap: 16px !important; }
          .btn-responsive { width: 100% !important; }

          .experience-row, .experience-row-reverse {
            flex-direction: column !important;
            gap: 32px !important;
            display: flex !important;
          }
          .experience-col {
            width: 100% !important;
            flex: none !important;
          }
          .exp-heading {
            font-size: 1.8rem !important;
          }

          /* Force Container Geometry on Phone Displays */
          .experience-gallery-container { 
            height: 320px !important; 
            display: block !important;
            clear: both !important;
          }
          
          .gallery-asset.gallery-main { 
            left: 0 !important;
            top: 0 !important;
            width: 100% !important; 
            height: 200px !important; 
          }
          
          .gallery-asset.gallery-sub-top { 
            left: 0 !important;
            top: 216px !important; 
            width: calc(50% - 6px) !important; 
            height: 90px !important; 
          }
          
          .gallery-asset.gallery-sub-bottom { 
            left: calc(50% + 6px) !important;
            top: 216px !important; 
            width: calc(50% - 6px) !important; 
            height: 90px !important; 
          }

          .gallery-asset.gallery-hidden {
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            height: 200px !important;
            opacity: 0 !important;
          }
        }
        /* UPDATE THESE THREE RULES INSIDE YOUR STYLE TAG: */
        .experience-gallery .gallery-main {
          grid-row: span 2;
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 16px;
          animation: shiftMain 1.2s cubic-bezier(0.25, 1, 0.5, 1) both;
        }
        .experience-gallery .gallery-sub-top {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 12px;
          animation: shiftTop 1.2s cubic-bezier(0.25, 1, 0.5, 1) both;
        }
        .experience-gallery .gallery-sub-bottom {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 12px;
          animation: shiftBottom 1.2s cubic-bezier(0.25, 1, 0.5, 1) both;
        }

        /* Interactive Location Tabs Styles */
        .tab-btn {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #8ca393;
          padding: 10px 20px;
          border-radius: 30px;
          cursor: pointer;
          font-size: 0.9rem;
          transition: all 0.2s ease;
        }
        .tab-btn.active {
          background: #F9F6F0;
          color: #141a16;
          border-color: #F9F6F0;
          font-weight: 600;
        }
        .display-card {
          position: relative;
          border-radius: 16px;
          overflow: hidden;
          margin-top: 20px;
          height: 200px;
          border: 1px solid rgba(255,255,255,0.05);
        }
        .display-card-overlay {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          background: linear-gradient(transparent, rgba(0,0,0,0.85));
          padding: 20px;
          text-align: left;
        }

        @media (max-width: 992px) {
          .rooms-grid { grid-template-columns: 1fr !important; max-width: 580px !important; margin: 0 auto; }
        }
        @media (max-width: 768px) {
          .brand-title { font-size: 2.25rem !important; }
          .button-group { flex-direction: column !important; width: 100%; gap: 16px !important; }
          .btn-responsive { width: 100% !important; }

          .experience-row, .experience-row-reverse {
            flex-direction: column !important;
            gap: 24px !important;
          }
          .experience-img {
            height: 240px !important;
          }
          .experience-gallery {
            height: 260px;
            gap: 8px;
          }
          .exp-heading {
            font-size: 1.8rem !important;
          }
        }
      `}</style>

      {/* SECTION 1: HERO */}
      <header style={styles.gatewayContainer}>
        {backgroundImages.map((img, index) => (
          <div key={index} style={{ ...styles.kenBurnsBackground(img), opacity: index === currentIdx ? 1 : 0, transition: 'opacity 1.5s ease-in-out' }} />
        ))}
        <div style={styles.overlayTint} />
        <main style={styles.gatewayContent}>
          <div style={styles.brandLogo}>
            <h1 className="brand-title" style={styles.brandTitle}>TRAILS OF BHETA</h1>
            <p style={styles.logoSubtext}>A home away from home</p>
          </div>
          <div style={{ height: '40px' }} />
          <div className="button-group" style={styles.buttonGroup}>
            <a href="#online-reception" onClick={handleOpenReception} className="btn-ghost btn-responsive" style={styles.btnBase}>
              Online Reception
            </a>
            <a href="#rooms-section" onClick={handleCheckRooms} className="btn-primary btn-responsive" style={styles.btnBase}>
              Continue To Website
            </a>
          </div>
        </main>
      </header>

      {/* SECTION 2: ABOUT & REVIEWS */}
      <section id="about-section" style={styles.aboutWrapper}>
        <div style={styles.aboutContentCard}>
          <h2 style={styles.aboutHeading}>About Bheta</h2>
          <p className="about-paragraph" style={styles.aboutText}>
            Nestled quietly against a backdrop of lush pine forests, our homestay offers a unique opportunity
            to slow down. Whether you are sitting out on the terrace watching the morning fog lift,
            enjoying a traditional home-cooked meal, or exploring winding hillside paths, this is your sanctuary.
          </p>
        </div>
        <div style={styles.reviewsTickerContainer}>
          <div className="ticker-track">
            {[...googleReviews, ...googleReviews].map((review, idx) => (
              <div key={idx} style={styles.reviewCard}>
                <div style={styles.starsRow}>*****</div>
                <p style={styles.reviewText}>{review.text}</p>
                <span style={styles.reviewAuthor}>{review.author}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: ROOMS GALLERY */}
      <section id="rooms-section" style={styles.roomsWrapper}>
        <h2 style={styles.sectionHeading}>Our Accommodation</h2>

        <div className="rooms-grid" style={styles.roomsGrid}>
          {ROOM_DATA.map((room) => {
            const currentImgIndex = activeImages[room.id] || 0;
            const currentMasterSrc = room.thumbnails[currentImgIndex];

            return (
              <div key={room.id} style={styles.v1RoomCard}>
                <div style={styles.masterImageContainer}>
                  <img src={currentMasterSrc} alt={`${room.name} Master`} style={styles.masterImage} />
                </div>

                <div style={styles.v1CardBody}>
                  <h3 style={styles.v1CardTitle}>{room.name}</h3>
                  <div style={styles.v1MetaTag}>{room.meta.toUpperCase()}</div>
                  <p style={styles.v1CardDesc}>{room.desc}</p>

                  <div style={styles.thumbnailRow}>
                    {room.thumbnails.map((thumb, idx) => (
                      <img
                        key={idx}
                        src={thumb}
                        alt={`${room.name} preview item ${idx}`}
                        className={`thumbnail-btn ${currentImgIndex === idx ? 'active' : ''}`}
                        onClick={() => handleThumbnailClick(room.id, idx)}
                        style={styles.thumbnailImg}
                      />
                    ))}
                  </div>

                  <div style={styles.v1FooterRow}>
                    <div style={styles.v1PriceLabel}>
                      {room.price} <span style={{ fontSize: '0.85rem', color: '#8ca393', fontWeight: 'normal' }}>/ night</span>
                    </div>
                    <button
                      className="btn-ghost"
                      onClick={() => handleOpenBooking(room.name)}
                      style={styles.v1ReserveBtn}
                    >
                      Reserve
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 4A: LIFE AT BHETA (light moss — breaks from dark rooms section above) */}
      <section id="life-at-bheta-section" style={styles.expWrapperLight}>
        <div style={styles.expGridContainer}>
          <div className="experience-row">
            <div className="experience-col">
              <RotatingGallery images={lifeGalleryImages} altPrefix="Life at Bheta" />
            </div>
            <div className="experience-col" style={{ textAlign: 'left' }}>
              <h2 className="exp-heading" style={styles.expTitle}>Life at Bheta</h2>
              <p style={styles.expDesc}>
                Experience a slower rhythm of living. Spend your afternoons lounging under fruit orchards, reading by the outdoor stone hearth, or enjoying home-cooked ancestral recipes freshly prepared with locally harvested organic ingredients. It's more than a stay; it's a sanctuary for the soul.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== SECTION 4B: TREKS NEAR US ==================== */}
      <section id="treks-section" style={styles.expWrapperDark}>
        <div style={styles.expGridContainer}>
          <div className="experience-row experience-row-reverse">
            <div className="experience-col">
              <RotatingGallery images={treksGalleryImages} altPrefix="Treks Near Us" />
            </div>
            <div className="experience-col" style={{ textAlign: 'left' }}>
              <h2 className="exp-heading" style={styles.expTitle}>Treks Near Us</h2>
              
              {/* Interactive buttons row */}
              <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
                {trekLocations.map((loc, index) => (
                  <button 
                    key={index} 
                    className={`tab-btn ${activeTrek === index ? 'active' : ''}`}
                    onClick={() => setActiveTrek(index)}
                  >
                    {loc.title}
                  </button>
                ))}
              </div>

              {/* Responsive image card containing title banner inside at the bottom */}
              <div className="display-card">
                <img src={trekLocations[activeTrek].img} alt={trekLocations[activeTrek].title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div className="display-card-overlay">
                  <h4 style={{ color: '#F9F6F0', margin: '0 0 4px 0', fontSize: '1.2rem', fontFamily: '"Playfair Display", serif' }}>{trekLocations[activeTrek].title}</h4>
                  <p style={{ color: '#8ca393', margin: 0, fontSize: '0.9rem' }}>{trekLocations[activeTrek].desc}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== SECTION 4C: ROADTRIPS FROM HERE ==================== */}
      <section id="roadtrips-section" style={styles.expWrapperLight}>
        <div style={styles.expGridContainer}>
          <div className="experience-row">
            <div className="experience-col">
              <RotatingGallery images={roadtripsGalleryImages} altPrefix="Roadtrips from Bheta" />
            </div>
            <div className="experience-col" style={{ textAlign: 'left' }}>
              <h2 className="exp-heading" style={styles.expTitle}>Roadtrips From Here</h2>
              
              {/* Interactive buttons row */}
              <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
                {roadtripLocations.map((loc, index) => (
                  <button 
                    key={index} 
                    className={`tab-btn ${activeRoadtrip === index ? 'active' : ''}`}
                    onClick={() => setActiveRoadtrip(index)}
                  >
                    {loc.title}
                  </button>
                ))}
              </div>

              {/* Display card banner mapping layout */}
              <div className="display-card">
                <img src={roadtripLocations[activeRoadtrip].img} alt={roadtripLocations[activeRoadtrip].title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div className="display-card-overlay">
                  <h4 style={{ color: '#F9F6F0', margin: '0 0 4px 0', fontSize: '1.2rem', fontFamily: '"Playfair Display", serif' }}>{roadtripLocations[activeRoadtrip].title}</h4>
                  <p style={{ color: '#8ca393', margin: 0, fontSize: '0.9rem' }}>{roadtripLocations[activeRoadtrip].desc}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div style={{ height: '100px' }} />
      {/* ==================== SECTION 5: HOW TO REACH US ==================== */}
      <section id="reach-section" style={styles.reachWrapper}>
        <div style={styles.reachContainer}>

          {/* Left Side: Route Navigation Selection Panel */}
          <div style={styles.reachLeftPanel}>
            <span style={styles.reachLabel}>CLICK A STARTING HUB TO SEE THE ROUTE:</span>

            <div style={styles.routeCardStack}>
              {routeData.map((route, idx) => {
                const isActive = activeRoute === idx;
                return (
                  <button
                    key={route.id}
                    onClick={() => setActiveRoute(idx)}
                    style={{
                      ...styles.routeCard,
                      borderColor: isActive ? '#22c55e' : 'rgba(255, 255, 255, 0.08)',
                      backgroundColor: isActive ? 'rgba(34, 197, 94, 0.05)' : 'rgba(255, 255, 255, 0.02)',
                    }}
                  >
                    <h4 style={{
                      ...styles.routeHubTitle,
                      color: isActive ? '#22c55e' : '#F9F6F0'
                    }}>
                      {route.hub} {route.sub && <span style={styles.routeHubSub}>({route.sub})</span>}
                    </h4>
                    <p style={styles.routeDistanceText}>{route.distance}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Side: Responsive Map / Visual Route Graphic */}
          <div style={styles.reachRightPanel}>
            <div style={styles.mapFrame}>
              <img
                src={routeData[activeRoute].mapImg}
                alt={routeData[activeRoute].hub}
                style={styles.mapAsset}
              />
            </div>
          </div>

        </div>
      </section>

      <div style={{ height: '100px' }} />

      {/* ==================== BOOKING PARTNER POPUP MODAL ==================== */}
      {isPopupOpen && (
        <div style={styles.modalOverlay} onClick={handleCloseBooking}>
          <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button style={styles.closeModalBtn} onClick={handleCloseBooking}>&times;</button>

            <h3 style={styles.modalTitle}>Book Your Stay</h3>
            <p style={styles.modalSubtitle}>Select a booking partner for <strong>{selectedRoom}</strong>:</p>

            <div style={styles.partnerGrid}>
              <a href="https://www.booking.com" target="_blank" rel="noreferrer" style={styles.partnerLink}>
                Booking.com
              </a>
              <a href="https://www.airbnb.com" target="_blank" rel="noreferrer" style={styles.partnerLink}>
                Airbnb
              </a>
              <a href="#online-reception" onClick={(e) => { handleCloseBooking(); handleOpenReception(e); }} style={styles.partnerLink}>
                Online Reception (Direct)
              </a>
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={(event) => handleOpenReception(event)}
        aria-label="Open online reception"
        style={styles.floatingHelpButton}
      >
        <span style={styles.helpBubble}>Need Help?</span>
        <span style={styles.helpButtonIcon}>
          <img src={avatar} alt="" style={styles.helpAvatarIcon} />
        </span>
      </button>

      {/* Online Reception Modal */}
      {showReception && <OnlineReception onClose={() => setShowReception(false)} />}
      <Footer />
    </div>
  );
}

const styles = {
  gatewayContainer: { position: 'relative', width: '100vw', height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '24px', boxSizing: 'border-box', overflow: 'hidden' },
  kenBurnsBackground: (bgImage) => ({ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundImage: `url(${bgImage})`, backgroundSize: 'cover', backgroundPosition: 'center', zIndex: 1, animation: 'kenBurnsEffect 20s infinite ease-in-out', willChange: 'transform' }),
  overlayTint: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0, 0, 0, 0.48)', zIndex: 2 },
  gatewayContent: { maxWidth: '600px', zIndex: 3 },
  brandLogo: { marginBottom: '10px' },
  brandTitle: { fontFamily: '"Playfair Display", "Georgia", serif', fontSize: '3rem', letterSpacing: '6px', color: '#F9F6F0', margin: 0 },
  logoSubtext: { fontSize: '0.9rem', letterSpacing: '8px', color: '#F9F6F0', opacity: 0.8, marginTop: '6px', textTransform: 'uppercase' },
  buttonGroup: { display: 'flex', gap: '20px', justifyContent: 'center', alignItems: 'center' },
  btnBase: { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '10px', padding: '16px 32px', fontSize: '1rem', fontWeight: '600', textDecoration: 'none', borderRadius: '4px', transition: 'all 0.3s ease', cursor: 'pointer' },
  floatingHelpButton: {
    position: 'fixed',
    right: '24px',
    bottom: '24px',
    zIndex: 1200,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: '8px',
    background: 'transparent',
    border: 'none',
    padding: 0,
    cursor: 'pointer',
  },
  helpBubble: {
    backgroundColor: '#F3EEDD',
    color: '#1A3322',
    padding: '8px 12px',
    borderRadius: '999px',
    fontSize: '0.8rem',
    fontWeight: '700',
    letterSpacing: '0.3px',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.2)',
  },
  helpButtonIcon: {
    width: '56px',
    height: '56px',
    borderRadius: '50%',
    backgroundColor: '#1A3322',
    color: '#F9F6F0',
    border: '1px solid rgba(255,255,255,0.12)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    boxShadow: '0 12px 30px rgba(0, 0, 0, 0.28)',
  },
  helpAvatarIcon: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },

  aboutWrapper: { display: 'flex', flexDirection: 'column', width: '100%' },
  aboutContentCard: { backgroundColor: '#141a16', padding: '100px 24px 60px 24px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' },
  aboutHeading: { fontFamily: '"Playfair Display", serif', fontSize: '3rem', color: '#F9F6F0', marginBottom: '20px', fontWeight: '400', letterSpacing: '1px' },
  aboutText: { maxWidth: '780px', fontSize: '1.12rem', lineHeight: '1.8', color: '#8ca393', fontWeight: '300' },
  reviewsTickerContainer: { backgroundColor: '#2d3830', padding: '50px 0', width: '100%', overflow: 'hidden', display: 'flex' },
  reviewCard: { background: 'rgba(20, 26, 22, 0.45)', border: '1px solid rgba(255, 255, 255, 0.06)', padding: '24px', borderRadius: '16px', marginRight: '32px', width: '380px', display: 'flex', flexDirection: 'column', gap: '12px' },
  starsRow: { color: '#fbbf24', fontSize: '12px' },
  reviewText: { fontSize: '0.9rem', fontStyle: 'italic', color: '#F9F6F0', margin: 0, fontWeight: '300' },
  reviewAuthor: { fontSize: '0.8rem', fontWeight: '600', color: '#8ca393' },

  // ACCOMMODATION LAYOUT STYLES
  roomsWrapper: { padding: '60px 24px 40px 24px', width: '100%', maxWidth: '1200px', margin: '0 auto' },
  sectionHeading: { fontFamily: '-apple-system, sans-serif', fontSize: '1.5rem', fontWeight: '600', color: '#F9F6F0', textAlign: 'left', marginBottom: '30px', letterSpacing: '0.5px' },
  roomsGrid: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '40px' },
  v1RoomCard: { backgroundColor: '#1d251f', borderRadius: '16px', overflow: 'hidden', width: '100%', border: '1px solid rgba(255,255,255,0.02)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' },
  masterImageContainer: { width: '100%', height: '300px', overflow: 'hidden', backgroundColor: '#141a16' },
  masterImage: { width: '100%', height: '100%', objectFit: 'cover' },
  v1CardBody: { padding: '24px', textAlign: 'left', display: 'flex', flexDirection: 'column', flexGrow: 1 },
  v1CardTitle: { fontFamily: '"Playfair Display", serif', color: '#F9F6F0', fontSize: '1.6rem', margin: '0 0 6px 0', fontWeight: 'normal' },
  v1MetaTag: { fontSize: '0.75rem', fontWeight: '700', color: '#22c55e', letterSpacing: '1px', marginBottom: '14px' },
  v1CardDesc: { color: '#8ca393', fontSize: '0.92rem', lineHeight: '1.6', marginBottom: '20px', minHeight: '44px' },

  thumbnailRow: { display: 'flex', gap: '10px', marginBottom: '30px', marginTop: 'auto' },
  thumbnailImg: { width: '55px', height: '40px', objectFit: 'cover', borderRadius: '6px', cursor: 'pointer', backgroundColor: '#141a16' },

  v1FooterRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '20px' },
  v1PriceLabel: { fontSize: '1.25rem', fontWeight: '700', color: '#F9F6F0' },
  v1ReserveBtn: { padding: '8px 24px', fontSize: '0.85rem', fontWeight: '600', borderRadius: '6px', minWidth: '100px' },

  modalOverlay: {
    position: 'fixed',
    top: 0, left: 0, width: '100vw', height: '100vh',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    display: 'flex', justifyContent: 'center', alignItems: 'center',
    zIndex: 1000,
  },
  modalContent: {
    backgroundColor: '#1d251f',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '16px',
    padding: '40px',
    maxWidth: '450px',
    width: '90%',
    textAlign: 'center',
    position: 'relative',
    boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
  },
  closeModalBtn: {
    position: 'absolute',
    top: '15px', right: '20px',
    background: 'none', border: 'none',
    color: '#8ca393', fontSize: '24px',
    cursor: 'pointer',
  },
  modalTitle: {
    fontFamily: '"Playfair Display", serif',
    color: '#F9F6F0', fontSize: '1.8rem',
    margin: '0 0 10px 0',
  },
  modalSubtitle: {
    color: '#8ca393', fontSize: '0.95rem',
    marginBottom: '30px', lineHeight: '1.5',
  },
  partnerGrid: {
    display: 'flex', flexDirection: 'column', gap: '12px',
  },
  partnerLink: {
    display: 'block', padding: '14px',
    backgroundColor: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: '8px',
    color: '#F9F6F0', textDecoration: 'none',
    fontWeight: '600', fontSize: '0.95rem',
    transition: 'all 0.2s ease',
    textAlign: 'center',
  },

  // EXPERIENCE SECTIONS (Life at Bheta / Treks Near Us / Roadtrips From Here)
  expWrapperDark: {
    padding: '100px 24px',
    width: '100%',
    backgroundColor: '#141a16',
  },
  expWrapperLight: {
    padding: '100px 24px',
    width: '100%',
    backgroundColor: '#28362C',
  },
  expGridContainer: {
    width: '100%',
    maxWidth: '1100px',
    margin: '0 auto',
  },
  expTitle: {
    fontFamily: '"Playfair Display", serif',
    fontSize: '2.2rem',
    color: '#F9F6F0',
    margin: '0 0 16px 0',
    fontWeight: 'normal',
    letterSpacing: '0.5px'
  },
  expDesc: {
    color: '#8ca393',
    fontSize: '1.05rem',
    lineHeight: '1.8',
    margin: 0,
    fontWeight: '300'
  },
  // Append these parameters inside your bottom const styles block:
  reachWrapper: {
    padding: '80px 24px',
    backgroundColor: '#141a16', // Primary Background color harmony
    width: '100%'
  },
  reachContainer: {
    width: '100%',
    maxWidth: '1100px',
    margin: '0 auto',
    display: 'flex',
    gap: '40px',
    flexWrap: 'wrap' // Automatically drops columns side-by-side on mobile
  },
  reachLeftPanel: {
    flex: '1 1 400px',
    display: 'flex',
    flexDirection: 'column',
    textAlign: 'left'
  },
  reachLabel: {
    fontSize: '0.8rem',
    fontWeight: '600',
    letterSpacing: '1px',
    color: '#8ca393',
    marginBottom: '20px',
    textTransform: 'uppercase'
  },
  routeCardStack: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px'
  },
  routeCard: {
    width: '100%',
    padding: '20px',
    borderRadius: '12px',
    border: '1px solid',
    textAlign: 'left',
    cursor: 'pointer',
    transition: 'all 0.25s ease',
    outline: 'none'
  },
  routeHubTitle: {
    margin: '0 0 6px 0',
    fontSize: '1.05rem',
    fontWeight: '600',
    lineHeight: '1.4'
  },
  routeHubSub: {
    fontSize: '0.9rem',
    fontWeight: '400',
    opacity: 0.85
  },
  routeDistanceText: {
    margin: 0,
    fontSize: '0.9rem',
    color: '#8ca393',
    fontWeight: '300'
  },
  reachRightPanel: {
    flex: '1 1 500px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  mapFrame: {
    width: '100%',
    height: '420px',
    borderRadius: '24px',
    overflow: 'hidden',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
  },
  mapAsset: {
    width: '100%',
    height: '100%',
    objectFit: 'cover'
  }
};