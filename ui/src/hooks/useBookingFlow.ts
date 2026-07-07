import { useState, useCallback } from 'react';
import { Booking } from '../types';
import { BookingService } from '../services';

/**
 * useBookingFlow - Hook for managing multi-step booking flow
 */
export const useBookingFlow = () => {
  const [step, setStep] = useState<number>(1);
  const [bookingData, setBookingData] = useState<Partial<Booking>>({});
  const [errors, setErrors] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const nextStep = useCallback(() => {
    setStep((s) => s + 1);
  }, []);

  const previousStep = useCallback(() => {
    setStep((s) => Math.max(1, s - 1));
  }, []);

  const updateBookingData = useCallback((updates: Partial<Booking>) => {
    setBookingData((prev) => ({ ...prev, ...updates }));
  }, []);

  const validateAndProceed = useCallback(
    (currentStepData: Partial<Booking>) => {
      const updated = { ...bookingData, ...currentStepData };
      const validation = BookingService.validateBooking(updated);

      if (!validation.isValid) {
        setErrors(validation.errors);
        return false;
      }

      setErrors([]);
      setBookingData(updated);
      return true;
    },
    [bookingData]
  );

  const resetFlow = useCallback(() => {
    setStep(1);
    setBookingData({});
    setErrors([]);
  }, []);

  return {
    step,
    bookingData,
    errors,
    isLoading,
    setIsLoading,
    nextStep,
    previousStep,
    updateBookingData,
    validateAndProceed,
    resetFlow,
  };
};
