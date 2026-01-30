'use client';

import { useState } from 'react';
import ReservationForm from './ReservationForm';
import TableAvailability from './TableAvailability';
import ConfirmationModal from './ConfirmationModal';
import ContactInfo from './ContactInfo';
import LocationMap from './LocationMap';

interface FormData {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  occasion: string;
  tablePreference: string;
  dietaryRestrictions: string;
  specialRequests: string;
}

const ReservationsInteractive = () => {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedGuests, setSelectedGuests] = useState(2);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [reservationDetails, setReservationDetails] = useState<FormData | null>(null);

  const handleFormSubmit = (data: FormData) => {
    setReservationDetails(data);
    setSelectedDate(data.date);
    setSelectedGuests(data.guests);
    setShowConfirmation(true);
  };

  const handleCloseConfirmation = () => {
    setShowConfirmation(false);
  };

  return (
    <div className="space-y-8">
      {/* Reservation Form */}
      <section>
        <ReservationForm onSubmit={handleFormSubmit} />
      </section>

      {/* Table Availability */}
      <section>
        <TableAvailability 
          selectedDate={selectedDate} 
          selectedGuests={selectedGuests} 
        />
      </section>

      {/* Contact and Location Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <ContactInfo />
        <LocationMap />
      </section>

      {/* Confirmation Modal */}
      {showConfirmation && reservationDetails && (
        <ConfirmationModal
          isOpen={showConfirmation}
          reservationDetails={reservationDetails}
          onClose={handleCloseConfirmation}
        />
      )}
    </div>
  );
};

export default ReservationsInteractive;