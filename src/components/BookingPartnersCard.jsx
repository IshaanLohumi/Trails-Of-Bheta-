import React from 'react';

export default function BookingPartnersCard() {
  // Replace these placeholder links with your actual property listing URLs
  const partners = [
    {
      name: "Booking.com",
      url: "https://www.booking.com", 
      subtext: "Book your stay via Booking.com",
      color: "#003580" // Booking.com brand color tint
    },
    {
      name: "Airbnb",
      url: "https://www.airbnb.com",
      subtext: "Book your stay via Airbnb",
      color: "#FF5A5F" // Airbnb brand color tint
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '10px', width: '100%' }}>
      <style>{`
        .partner-link {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 14px 20px;
          text-decoration: none;
          border-radius: 8px;
          cursor: pointer;
          font-family: system-ui, -apple-system, sans-serif;
          transition: transform 0.2s ease, filter 0.2s ease;
        }
        .partner-link:hover {
          filter: brightness(1.1);
          transform: translateY(-1px);
        }
        .partner-link:active {
          transform: translateY(1px);
        }
      `}</style>

      <div style={{ fontSize: '11px', color: '#8e9aa8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '2px', fontWeight: '600' }}>
        Select your preferred platform:
      </div>

      {partners.map((partner, index) => (
        <a
          key={index}
          href={partner.url}
          target="_blank"
          rel="noopener noreferrer"
          className="partner-link"
          style={{
            backgroundColor: partner.color,
          }}
        >
          <span style={{ fontSize: '13px', fontWeight: '700', color: '#ffffff', letterSpacing: '0.02em' }}>
            {partner.name}
          </span>
        </a>
      ))}
      
      <div style={{ fontSize: '10px', color: '#576574', textAlign: 'center', marginTop: '4px' }}>
        Hosting handled directly by Trails of Bheta team.
      </div>
    </div>
  );
}