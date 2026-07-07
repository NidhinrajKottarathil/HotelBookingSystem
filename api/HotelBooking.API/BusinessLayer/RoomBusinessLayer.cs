using HotelBooking.API.BusinessLayer.Interfaces;
using HotelBooking.API.Data;
using HotelBooking.Model.DTOs.Room;
using HotelBooking.Model.Entities;
using Microsoft.EntityFrameworkCore;
using System.Linq.Expressions;

namespace HotelBooking.API.BusinessLayer;

/// <summary>
/// Implements room-related business rules: availability queries, search filtering,
/// and booking conflict detection.
/// </summary>
/// <param name="dbContext">The database context used to query <see cref="Room"/> and <see cref="Model.Entities.Booking"/> records.</param>
public class RoomBusinessLayer(HotelBookingDbContext dbContext) : IRoomBusinessLayer
{
    private readonly HotelBookingDbContext _dbContext = dbContext;

    /// <summary>
    /// Reusable projection from <see cref="Room"/> to <see cref="RoomDto"/>, expressed as an
    /// expression tree so it can be translated to SQL by EF Core's <c>Select</c> and reused
    /// consistently across every query in this class instead of duplicating the mapping.
    /// </summary>
    private static readonly Expression<Func<Room, RoomDto>> ToRoomDto = r => new RoomDto
    {
        Id = r.Id,
        RoomNumber = r.RoomNumber,
        Type = r.Type,
        PricePerNight = r.PricePerNight,
        Capacity = r.Capacity,
        Description = r.Description,
        IsAvailable = r.IsAvailable,
        Rating = r.Rating
    };

    /// <summary>
    /// Retrieves all rooms currently marked as available.
    /// </summary>
    /// <returns>The list of available rooms.</returns>
    public async Task<List<RoomDto>> GetAvailableRoomsAsync()
    {
        return await _dbContext.Rooms
            .Where(r => r.IsAvailable)
            .Select(ToRoomDto)
            .ToListAsync();
    }

    /// <summary>
    /// Retrieves the details of a single room by id, regardless of availability.
    /// </summary>
    /// <param name="id">The room's unique identifier.</param>
    /// <returns>The room's details, or <c>null</c> if no room with the given id exists.</returns>
    public async Task<RoomDto?> GetRoomDetailsAsync(int id)
    {
        return await _dbContext.Rooms
            .Where(r => r.Id == id)
            .Select(ToRoomDto)
            .FirstOrDefaultAsync();
    }

    /// <summary>
    /// Filters available rooms by guest capacity, room type, and maximum price.
    /// </summary>
    /// <param name="criteria">The search criteria to apply.</param>
    /// <returns>The list of rooms matching the criteria.</returns>
    public async Task<List<RoomDto>> FilterRoomsAsync(RoomSearchRequest criteria)
    {
        return await _dbContext.Rooms
            .Where(r => r.IsAvailable &&
                       r.Capacity >= criteria.Guests &&
                       (criteria.Type == null || r.Type == criteria.Type) &&
                       (criteria.MaxPrice == null || r.PricePerNight <= criteria.MaxPrice))
            .Select(ToRoomDto)
            .ToListAsync();
    }

    /// <summary>
    /// Determines whether a room is available for a given date range, i.e. it is marked
    /// available and has no overlapping bookings.
    /// </summary>
    /// <param name="roomId">The room's unique identifier.</param>
    /// <param name="checkIn">The desired check-in date.</param>
    /// <param name="checkOut">The desired check-out date.</param>
    /// <returns><c>true</c> if the room is available for the entire date range; otherwise <c>false</c>.</returns>
    public async Task<bool> IsRoomAvailableAsync(int roomId, DateTime checkIn, DateTime checkOut)
    {
        var room = await _dbContext.Rooms.FirstOrDefaultAsync(r => r.Id == roomId);
        if (room == null || !room.IsAvailable)
            return false;

        // Check if there's any conflicting bookings
        var hasConflict = await _dbContext.Bookings.AnyAsync(b =>
            b.RoomId == roomId &&
            b.CheckInDate < checkOut &&
            b.CheckOutDate > checkIn);

        return !hasConflict;
    }
}
