/**
 * Hotel Booking System - Type Definitions
 */

// Enums
export enum RoomCategory {
  SINGLE = 'SINGLE',
  DOUBLE = 'DOUBLE',
  SUITE = 'SUITE',
  DELUXE = 'DELUXE',
  STUDIO = 'STUDIO',
}

export enum RoomStatus {
  AVAILABLE = 'AVAILABLE',
  OCCUPIED = 'OCCUPIED',
  MAINTENANCE = 'MAINTENANCE',
  BLOCKED = 'BLOCKED',
}

export enum BookingStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  CHECKED_IN = 'CHECKED_IN',
  CHECKED_OUT = 'CHECKED_OUT',
  CANCELLED = 'CANCELLED',
  NO_SHOW = 'NO_SHOW',
}

export enum BookingSource {
  WEBSITE = 'WEBSITE',
  THIRD_PARTY = 'THIRD_PARTY',
  RECEPTION = 'RECEPTION',
}

export enum AuditAction {
  CREATED = 'CREATED',
  UPDATED = 'UPDATED',
  DELETED = 'DELETED',
  CHECKED_IN = 'CHECKED_IN',
  CHECKED_OUT = 'CHECKED_OUT',
  CANCELLED = 'CANCELLED',
  MAINTENANCE_STARTED = 'MAINTENANCE_STARTED',
  MAINTENANCE_COMPLETED = 'MAINTENANCE_COMPLETED',
  DAMAGE_REPORTED = 'DAMAGE_REPORTED',
  LOYALTY_POINTS_ADDED = 'LOYALTY_POINTS_ADDED',
}

export enum LoyaltyTier {
  BRONZE = 'BRONZE',
  SILVER = 'SILVER',
  GOLD = 'GOLD',
  PLATINUM = 'PLATINUM',
}

// Core Interfaces
export interface Room {
  id: string;
  roomNumber: string;
  category: RoomCategory;
  status: RoomStatus;
  floor: number;
  capacity: number;
  pricePerNight: number;
  description: string;
  amenities: string[];
  images: string[];
  hotelId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Customer {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  dateOfBirth?: Date;
  nationality?: string;
  identityType?: string; // Passport, Driver's License, etc.
  identityNumber?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Booking {
  id: string;
  customerId: string;
  roomId?: string; // If null, booking is for a room category
  roomCategory?: RoomCategory; // If roomId is null, search for available rooms in category
  checkInDate: Date;
  checkOutDate: Date;
  status: BookingStatus;
  numberOfGuests: number;
  totalPrice: number;
  source: BookingSource;
  specialRequests?: string;
  loyaltyMemberId?: string;
  loyaltyPointsEarned: number;
  createdAt: Date;
  updatedAt: Date;
  confirmedAt?: Date;
  checkedInAt?: Date;
  checkedOutAt?: Date;
  cancelledAt?: Date;
}

export interface Hotel {
  id: string;
  name: string;
  city: string;
  state: string;
  country: string;
  address: string;
  postalCode: string;
  phoneNumber: string;
  email: string;
  website?: string;
  totalRooms: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface LoyaltyMember {
  id: string;
  customerId: string;
  membershipNumber: string;
  tier: LoyaltyTier;
  totalPoints: number;
  totalNightsStayed: number;
  totalSpent: number;
  joinDate: Date;
  lastActivityDate: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuditLog {
  id: string;
  entityType: 'ROOM' | 'BOOKING' | 'CUSTOMER' | 'LOYALTY_MEMBER';
  entityId: string;
  action: AuditAction;
  userId: string; // Staff member who made the change
  changes: Record<string, any>; // What was changed
  timestamp: Date;
  ipAddress?: string;
}

export interface RoomHistory {
  id: string;
  roomId: string;
  bookingId?: string;
  customerId?: string;
  checkInDate: Date;
  checkOutDate: Date;
  status: 'COMPLETED' | 'CANCELLED' | 'MAINTENANCE';
  occupancyRate: number; // Percentage of booked nights
  notes?: string;
  damageReported?: boolean;
  damageDescription?: string;
  createdAt: Date;
}

export interface AvailabilityResult {
  roomId: string;
  roomNumber: string;
  category: RoomCategory;
  pricePerNight: number;
  available: boolean;
  availableFrom?: Date;
  availableUntil?: Date;
}

export interface SearchCriteria {
  checkInDate: Date;
  checkOutDate: Date;
  roomCategory?: RoomCategory;
  numberOfGuests?: number;
}

export interface BookingValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

export interface UserSession {
  id: string;
  userId: string;
  userType: 'CUSTOMER' | 'STAFF';
  email: string;
  name: string;
  isLoyaltyMember?: boolean;
  loyaltyTier?: LoyaltyTier;
  loginTime: Date;
  lastActivityTime: Date;
}
