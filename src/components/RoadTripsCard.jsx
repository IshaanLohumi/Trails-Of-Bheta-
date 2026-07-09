import React, { useState } from 'react';

// Import your remaining local asset images for the road trips
import tripAlmora from '../assets/Almora-Trip.jpg';
import tripKausani from '../assets/Kausani-Trip.jpg';
import tripNainital from '../assets/Nainital-Trip.jpg';
import tripDehradun from '../assets/DehraDun-Trip.jpg';
import tripRanikhet from '../assets/Ranikhet-Trip.jpg';
import tripKainchidham from '../assets/Kainchidham-Trip.jpg';

export default function RoadTripsCard() {
  const [openIndex, setOpenIndex] = useState(null);

  // Exact names and data pulled directly from your V1 layout design
  const trips = [
    {
      title: "Almora Ridge Drive",
      subtitle: "65 km scenic highway",
      image: tripAlmora,
    },
    {
      title: "Kausani Trek",
      subtitle: "11 km spiritual path",
      image: tripKausani,
    },
    {
      title: "Nainital Lake Tour",
      subtitle: "45 km picturesque drive",
      image: tripNainital,
    },
    {
      title: "Dehradun Mountain Tour",
      subtitle: "107 km scenic drive",
      image: tripDehradun,
    },
    {
      title: "Ranikhet Adventure",
      subtitle: "85 km thrilling trek",
      image: tripRanikhet,
    },
    {
      title: "Kainchidham Excursion",
      subtitle: "107 km spiritual path",
      image: tripKainchidham,
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '10px', width: '100%' }}>
      {/* Re-injecting the identical smooth pulsing keyframe animation logic */}
      <style>{`
        @keyframes pulseBorderTrips {
          0% {
            border-color: rgba(34, 197, 94, 0.6);
            box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.2);
          }
          50% {
            border-color: rgba(34, 197, 94, 1);
            box-shadow: 0 0 8px 2px rgba(34, 197, 94, 0.35);
          }
          100% {
            border-color: rgba(34, 197, 94, 0.6);
            box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.2);
          }
        }
      `}</style>

      <div style={{ fontSize: '11px', color: '#8e9aa8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px', fontWeight: '600' }}>
        SELECT A ROAD-TRIP DESTINATION ROUTE:
      </div>

      {trips.map((trip, index) => {
        const isOpen = openIndex === index;
        return (
          <div 
            key={index} 
            style={{ 
              border: isOpen ? '1px solid #22c55e' : '1px solid rgba(255, 255, 255, 0.1)', 
              borderRadius: '8px', 
              overflow: 'hidden',
              backgroundColor: 'rgba(255, 255, 255, 0.02)',
              animation: isOpen ? 'pulseBorderTrips 2s infinite ease-in-out' : 'none',
              transition: 'border-color 0.3s ease, box-shadow 0.3s ease'
            }}
          >
            {/* Header Accordion Button */}
            <button
              onClick={() => setOpenIndex(isOpen ? null : index)}
              style={{ 
                width: '100%', 
                padding: '12px', 
                background: isOpen ? 'rgba(34, 197, 94, 0.05)' : 'transparent', 
                color: isOpen ? '#22c55e' : '#ffffff',
                border: 'none', 
                textAlign: 'left', 
                cursor: 'pointer', 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                transition: 'background 0.2s ease'
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', paddingRight: '8px' }}>
                <span style={{ fontSize: '12px', fontWeight: '600', lineHeight: '1.4' }}>{trip.title}</span>
                <span style={{ fontSize: '11px', color: isOpen ? '#22c55e' : '#8e9aa8' }}>{trip.subtitle}</span>
              </div>
              <span style={{ 
                fontSize: '10px', 
                color: '#8e9aa8', 
                transform: isOpen ? 'rotate(180deg)' : 'none', 
                transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)' 
              }}>
                ▼
              </span>
            </button>
            
            {/* Smooth Animated Container */}
            <div style={{
              maxHeight: isOpen ? '240px' : '0px',
              opacity: isOpen ? 1 : 0,
              padding: isOpen ? '8px' : '0px 8px',
              background: 'rgba(0, 0, 0, 0.2)',
              borderTop: isOpen ? '1px solid rgba(255, 255, 255, 0.05)' : '1px solid transparent',
              overflow: 'hidden',
              transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)'
            }}>
              <img 
                src={trip.image} 
                alt={`Route overview for ${trip.title}`} 
                style={{ 
                  width: '100%', 
                  height: 'auto', 
                  maxHeight: '180px',
                  objectFit: 'cover', 
                  borderRadius: '6px',
                  backgroundColor: '#111',
                  transform: isOpen ? 'translateY(0)' : 'translateY(-10px)',
                  transition: 'transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)'
                }} 
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}