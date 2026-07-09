// src/components/CardRenderer.jsx
import React from 'react';
import RoomsCard from './RoomsCard';
import ReachCard from './ReachCard';
import RoadTripsCard from './RoadTripsCard';
import TreksCard from './TreksCard';
import BookingPartnersCard from './BookingPartnersCard';

/**
 * CardRenderer maps cardKey -> component
 * Add other cards here as you create them.
 */
export default function CardRenderer({ cardKey, cardData, onReserve }) {
  switch (cardKey) {
    case 'rooms':
      return <RoomsCard onReserve={onReserve} {...cardData} />;
    case 'reach':
      return <ReachCard />;
    case 'roadtrips':
      return <RoadTripsCard />;
    case 'treks':
      return <TreksCard />;
    case 'booking_partners':
    case 'booking_Partners':
      return <BookingPartnersCard />;
    default:
      return null;
  }
}