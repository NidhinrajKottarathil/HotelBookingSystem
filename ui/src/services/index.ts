/**
 * Service Layer Index
 * Centralized export of all services
 */

export { default as RoomService } from './RoomService';
export { default as BookingService } from './BookingService';
export { default as CustomerService } from './CustomerService';
export { default as LoyaltyService } from './LoyaltyService';
export { default as AuditService } from './AuditService';
export { default as AuthService } from './AuthService';

// Service types
export type {
  Room,
  Booking,
  Customer,
  LoyaltyMember,
  AuditLog,
  SearchCriteria,
  AvailabilityResult,
  BookingValidationResult,
} from '../types';
