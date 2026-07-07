import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Room, AvailabilityResult } from '../types';

interface RoomContextType {
  rooms: Room[];
  availableRooms: AvailabilityResult[];
  setRooms: (rooms: Room[]) => void;
  setAvailableRooms: (rooms: AvailabilityResult[]) => void;
  getRoomById: (roomId: string) => Room | undefined;
  addRoom: (room: Room) => void;
  updateRoom: (roomId: string, updates: Partial<Room>) => void;
}

const RoomContext = createContext<RoomContextType | undefined>(undefined);

export const RoomProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [availableRooms, setAvailableRooms] = useState<AvailabilityResult[]>([]);

  const getRoomById = (roomId: string) => {
    return rooms.find((r) => r.id === roomId);
  };

  const addRoom = (room: Room) => {
    setRooms((prev) => [...prev, room]);
  };

  const updateRoom = (roomId: string, updates: Partial<Room>) => {
    setRooms((prev) =>
      prev.map((r) => (r.id === roomId ? { ...r, ...updates } : r))
    );
  };

  return (
    <RoomContext.Provider
      value={{
        rooms,
        availableRooms,
        setRooms,
        setAvailableRooms,
        getRoomById,
        addRoom,
        updateRoom,
      }}
    >
      {children}
    </RoomContext.Provider>
  );
};

export const useRoom = (): RoomContextType => {
  const context = useContext(RoomContext);
  if (context === undefined) {
    throw new Error('useRoom must be used within a RoomProvider');
  }
  return context;
};
