import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Booking } from '../types';

interface BookingContextType {
  bookings: Booking[];
  currentBooking: Booking | null;
  addBooking: (booking: Booking) => void;
  setCurrentBooking: (booking: Booking | null) => void;
  updateBooking: (bookingId: string, updates: Partial<Booking>) => void;
  removeBooking: (bookingId: string) => void;
  getCustomerBookings: (customerId: string) => Booking[];
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [currentBooking, setCurrentBooking] = useState<Booking | null>(null);

  const addBooking = (booking: Booking) => {
    setBookings((prev) => [...prev, booking]);
  };

  const updateBooking = (bookingId: string, updates: Partial<Booking>) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, ...updates } : b))
    );

    if (currentBooking?.id === bookingId) {
      setCurrentBooking({ ...currentBooking, ...updates });
    }
  };

  const removeBooking = (bookingId: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== bookingId));

    if (currentBooking?.id === bookingId) {
      setCurrentBooking(null);
    }
  };

  const getCustomerBookings = (customerId: string) => {
    return bookings.filter((b) => b.customerId === customerId);
  };

  return (
    <BookingContext.Provider
      value={{
        bookings,
        currentBooking,
        addBooking,
        setCurrentBooking,
        updateBooking,
        removeBooking,
        getCustomerBookings,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = (): BookingContextType => {
  const context = useContext(BookingContext);
  if (context === undefined) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};
