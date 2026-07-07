import {
  Booking,
  BookingStatus,
  BookingValidationResult,
} from '../types';
import RoomService from './RoomService';

/**
 * Booking Service - Handles all booking-related operations
 */
class BookingService {
  private bookings: Booking[] = [];
  private nextBookingId = 1;

  /**
   * Create a new booking
   */
  createBooking(bookingData: Omit<Booking, 'id' | 'createdAt' | 'updatedAt'>): Booking {
    // Validate booking
    const validation = this.validateBooking(bookingData);
    if (!validation.isValid) {
      throw new Error(`Booking validation failed: ${validation.errors.join(', ')}`);
    }

    const newBooking: Booking = {
      ...bookingData,
      id: `booking-${this.nextBookingId++}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.bookings.push(newBooking);
    return newBooking;
  }

  /**
   * Get booking by ID
   */
  getBookingById(bookingId: string): Booking | undefined {
    return this.bookings.find((b) => b.id === bookingId);
  }

  /**
   * Get bookings by customer ID
   */
  getBookingsByCustomerId(customerId: string): Booking[] {
    return this.bookings.filter((b) => b.customerId === customerId);
  }

  /**
   * Get bookings for a specific room
   */
  getBookingsByRoomId(roomId: string): Booking[] {
    return this.bookings.filter((b) => b.roomId === roomId);
  }

  /**
   * Get active bookings (confirmed or checked-in)
   */
  getActiveBookings(): Booking[] {
    return this.bookings.filter(
      (b) =>
        b.status === BookingStatus.CONFIRMED || b.status === BookingStatus.CHECKED_IN
    );
  }
  isRoomAvailable(roomId: string, checkInDate: Date, checkOutDate: Date): boolean {
    const conflictingBookings = this.bookings.filter(
      (b) =>
        b.roomId === roomId &&
        (b.status === BookingStatus.CONFIRMED || b.status === BookingStatus.CHECKED_IN) &&
        !(checkOutDate <= b.checkInDate || checkInDate >= b.checkOutDate)
    );

    return conflictingBookings.length === 0;
  }

  /**
   * Confirm a booking
   */
  confirmBooking(bookingId: string): boolean {
    const booking = this.bookings.find((b) => b.id === bookingId);
    if (booking && booking.status === BookingStatus.PENDING) {
      booking.status = BookingStatus.CONFIRMED;
      booking.confirmedAt = new Date();
      booking.updatedAt = new Date();
      return true;
    }
    return false;
  }

  /**
   * Check in a booking
   */
  checkInBooking(bookingId: string): boolean {
    const booking = this.bookings.find((b) => b.id === bookingId);
    if (booking && booking.status === BookingStatus.CONFIRMED) {
      booking.status = BookingStatus.CHECKED_IN;
      booking.checkedInAt = new Date();
      booking.updatedAt = new Date();
      return true;
    }
    return false;
  }

  /**
   * Check out a booking
   */
  checkOutBooking(bookingId: string): boolean {
    const booking = this.bookings.find((b) => b.id === bookingId);
    if (booking && booking.status === BookingStatus.CHECKED_IN) {
      booking.status = BookingStatus.CHECKED_OUT;
      booking.checkedOutAt = new Date();
      booking.updatedAt = new Date();
      return true;
    }
    return false;
  }

  /**
   * Cancel a booking
   */
  cancelBooking(bookingId: string): boolean {
    const booking = this.bookings.find((b) => b.id === bookingId);
    if (
      booking &&
      (booking.status === BookingStatus.PENDING ||
        booking.status === BookingStatus.CONFIRMED)
    ) {
      booking.status = BookingStatus.CANCELLED;
      booking.cancelledAt = new Date();
      booking.updatedAt = new Date();
      return true;
    }
    return false;
  }

  /**
   * Validate booking data
   */
  validateBooking(bookingData: Partial<Booking>): BookingValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    // Check required fields
    if (!bookingData.customerId) {
      errors.push('Customer ID is required');
    }

    if (!bookingData.checkInDate || !bookingData.checkOutDate) {
      errors.push('Check-in and check-out dates are required');
    }

    // Check date logic
    if (bookingData.checkInDate && bookingData.checkOutDate) {
      if (bookingData.checkInDate >= bookingData.checkOutDate) {
        errors.push('Check-in date must be before check-out date');
      }

      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (bookingData.checkInDate < today) {
        errors.push('Check-in date cannot be in the past');
      }
    }

    // Check number of guests
    if (!bookingData.numberOfGuests || bookingData.numberOfGuests < 1) {
      errors.push('Number of guests must be at least 1');
    }

    // Check room availability if specific room is specified
    if (
      bookingData.roomId &&
      bookingData.checkInDate &&
      bookingData.checkOutDate
    ) {
      if (
        !this.isRoomAvailable(
          bookingData.roomId,
          bookingData.checkInDate,
          bookingData.checkOutDate
        )
      ) {
        errors.push('Selected room is not available for the specified dates');
      }
    }

    return {
      isValid: errors.length === 0,
      errors,
      warnings,
    };
  }

  /**
   * Calculate booking price
   */
  async calculateBookingPrice(roomId: string, checkInDate: Date, checkOutDate: Date): Promise<number> {
    const room = await RoomService.getRoomById(roomId);
    if (!room) {
      throw new Error('Room not found');
    }

    const nights = Math.ceil(
      (checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24)
    );
    return room.pricePerNight * nights;
  }


}

export default new BookingService();
