using HotelBooking.Model.DTOs.Booking;

namespace HotelBooking.API.Services.Interfaces;

public interface IBookingService
{
    Task<BookingDto?> GetBookingByIdAsync(int id);
    Task<List<BookingDto>> GetUserBookingsAsync(int userId);
    Task<BookingDto?> CreateBookingAsync(int userId, CreateBookingRequest request);
    Task<BookingDto?> UpdateBookingAsync(int id, UpdateBookingRequest request);
    Task<bool> CancelBookingAsync(int id);
}
