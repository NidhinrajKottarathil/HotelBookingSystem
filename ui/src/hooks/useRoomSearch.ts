import { useState, useCallback } from 'react';
import { SearchCriteria, AvailabilityResult } from '../types';
import { RoomService } from '../services';

/**
 * useRoomSearch - Hook for searching available rooms
 */
export const useRoomSearch = () => {
  const [searchCriteria, setSearchCriteria] = useState<SearchCriteria>({
    checkInDate: new Date(),
    checkOutDate: new Date(Date.now() + 86400000), // Next day
  });
  const [results, setResults] = useState<AvailabilityResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const search = useCallback(
    async (criteria?: SearchCriteria) => {
      setIsLoading(true);
      setError(null);

      try {
        const searchParams = criteria || searchCriteria;

        // Validate dates
        if (searchParams.checkInDate >= searchParams.checkOutDate) {
          throw new Error('Check-in date must be before check-out date');
        }

        const availableRooms = await RoomService.searchAvailableRooms(searchParams);
        setResults(availableRooms);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Search failed');
        setResults([]);
      } finally {
        setIsLoading(false);
      }
    },
    [searchCriteria]
  );

  const updateCriteria = useCallback((updates: Partial<SearchCriteria>) => {
    setSearchCriteria((prev) => ({ ...prev, ...updates }));
  }, []);

  const clearSearch = useCallback(() => {
    setResults([]);
    setError(null);
  }, []);

  return {
    searchCriteria,
    results,
    isLoading,
    error,
    search,
    updateCriteria,
    clearSearch,
  };
};
