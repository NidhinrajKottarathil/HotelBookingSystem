import {
  Room,
  RoomStatus,
  RoomCategory,
  AvailabilityResult,
  SearchCriteria,
} from '../types';
import { apiFetch } from './apiClient';

/**
 * Maps the backend RoomDto to the frontend Room model.
 */
export function mapRoomDtoToRoom(dto: any): Room {
  return {
    id: dto.id.toString(),
    roomNumber: dto.roomNumber,
    category: dto.type.toUpperCase() as RoomCategory,
    status: dto.isAvailable ? RoomStatus.AVAILABLE : RoomStatus.OCCUPIED,
    floor: Math.floor(parseInt(dto.roomNumber) / 100) || 1,
    capacity: dto.capacity,
    pricePerNight: dto.pricePerNight,
    description: dto.description || '',
    amenities: ['WiFi', 'Air Conditioning', 'TV', 'Bathroom'],
    images: [],
    hotelId: 'hotel-001',
    createdAt: dto.createdAt ? new Date(dto.createdAt) : new Date(),
    updatedAt: dto.updatedAt ? new Date(dto.updatedAt) : new Date(),
  };
}

/**
 * Room Service - Handles all room-related operations
 */
class RoomService {
  /**
   * Get all rooms from backend API
   */
  async getAllRooms(): Promise<Room[]> {
    const dtos = await apiFetch<any[]>('/api/Rooms');
    return dtos.map(mapRoomDtoToRoom);
  }

  /**
   * Get room by ID from backend API
   */
  async getRoomById(roomId: string): Promise<Room> {
    const dto = await apiFetch<any>(`/api/Rooms/${roomId}`);
    return mapRoomDtoToRoom(dto);
  }

  /**
   * Search available rooms based on criteria via backend API
   */
  async searchAvailableRooms(criteria: SearchCriteria): Promise<AvailabilityResult[]> {
    const payload = {
      checkInDate: criteria.checkInDate.toISOString(),
      checkOutDate: criteria.checkOutDate.toISOString(),
      guests: criteria.numberOfGuests || 1,
      type: criteria.roomCategory, // Maps to backend string 'Type'
    };

    const dtos = await apiFetch<any[]>('/api/Rooms/search', {
      method: 'POST',
      body: JSON.stringify(payload),
    });

    return dtos.map((dto) => ({
      roomId: dto.id.toString(),
      roomNumber: dto.roomNumber,
      category: dto.type.toUpperCase() as RoomCategory,
      pricePerNight: dto.pricePerNight,
      available: dto.isAvailable,
      availableFrom: criteria.checkInDate,
      availableUntil: criteria.checkOutDate,
    }));
  }

  /**
   * Stub update room status (local-only, not backend integrated)
   */
  async updateRoomStatus(roomId: string, status: RoomStatus): Promise<boolean> {
    console.warn(`Local room status update stub called for Room ID: ${roomId} to ${status}`);
    return true;
  }
}

export default new RoomService();
