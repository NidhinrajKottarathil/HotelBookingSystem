using HotelBooking.Model.DTOs.Booking;

namespace HotelBooking.API.BusinessLayer.Interfaces;

public interface IBookingBusinessLayer
{
    Task<bool> ValidateBookingAsync(int roomId, DateTime checkIn, DateTime checkOut);
    Task<decimal> CalculateTotalPriceAsync(int roomId, DateTime checkIn, DateTime checkOut);
    Task<BookingDto?> ProcessBookingAsync(int userId, CreateBookingRequest request);
    Task<bool> CanCancelBookingAsync(int bookingId);
}
