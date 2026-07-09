// src/components/RoomsCard.jsx
import React, { useState } from 'react';
import './RoomsCard.css';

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

const ROOM_DATA = [
  {
    id: 'penthouse',
    name: 'Penthouse Deluxe',
    price: 'Rs: 3000 / night',
    meta: 'Max 4 Guests • King Bed & Bunk Bed • Private Balcony',
    desc: 'Wake up right level with the forest canopy. Features sweeping valley views and a cozy interior.',
    thumbnails: [familyMain, familyWindow, familyOutside, familyWash],
    main: familyMain
  },
  {
    id: 'standard',
    name: 'Standard Deluxe',
    price: 'Rs: 2000 / night',
    meta: 'Max 2 Guests • King Bed • Shared Balcony',
    desc: 'Wake up with a refreshing view of the mountains. Features sweeping valley views and a cozy interior.',
    thumbnails: [standardMain, standardWindow, standardBalcony, washroomPic],
    main: standardMain
  },
  {
    id: 'normal',
    name: 'Standard Room',
    price: 'Rs: 2000 / night',
    meta: 'Max 2 Guests • Queen Bed • Easy Access',
    desc: 'Wake up with a refreshing view of the yard with a backdrop of mountains. Cozy room with a homely vibe.',
    thumbnails: [normalMain, normalWindow, washroomPic],
    main: normalMain
  }
];

export default function RoomsCard({ onReserve = () => {} }) {
  const initialMasters = ROOM_DATA.reduce((acc, room) => {
    acc[room.id] = room.main;
    return acc;
  }, {});

  const [masters, setMasters] = useState(initialMasters);

  const handleThumbnailClick = (roomId, src) => {
    setMasters(prev => ({ ...prev, [roomId]: src }));
  };

  return (
    <section className="rooms-section">
      <h3 className="section-title">Our Accommodation</h3>
      <div className="rooms-grid">
        {ROOM_DATA.map(room => (
          <div key={room.id} className="room-card">
            <div className="room-image">
              <img src={masters[room.id]} alt={room.name} />
              <div className="img-caption">{room.name}</div>
            </div>

            <div className="room-info">
              <h4>{room.name}</h4>
              <p className="room-meta">{room.meta}</p>
              <p className="room-desc">{room.desc}</p>

              <div className="room-thumbnails">
                {room.thumbnails.map((thumb, index) => (
                  <img
                    key={index}
                    src={thumb}
                    alt={`${room.name} view ${index + 1}`}
                    onClick={() => handleThumbnailClick(room.id, thumb)}
                  />
                ))}
              </div>

              <div className="room-price-row">
                <span className="price">{room.price}</span>
                <button
                  className="btn-room-book"
                  type="button"
                  onClick={() => onReserve({ room: room.name })}
                >
                  Reserve
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}
