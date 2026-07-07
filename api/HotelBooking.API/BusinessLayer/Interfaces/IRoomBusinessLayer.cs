using HotelBooking.Model.DTOs.Room;

namespace HotelBooking.API.BusinessLayer.Interfaces;

/// <summary>
/// Encapsulates room-related business rules: availability queries, filtering, and booking conflict checks.
/// </summary>
public interface IRoomBusinessLayer
{
    /// <summary>
    /// Retrieves all rooms currently marked as available.
    /// </summary>
    /// <returns>The list of available rooms.</returns>
    Task<List<RoomDto>> GetAvailableRoomsAsync();

    /// <summary>
    /// Retrieves the details of a single room by id, regardless of availability.
    /// </summary>
    /// <param name="id">The room's unique identifier.</param>
    /// <returns>The room's details, or <c>null</c> if no room with the given id exists.</returns>
    Task<RoomDto?> GetRoomDetailsAsync(int id);

    /// <summary>
    /// Filters available rooms by guest capacity, room type, and maximum price.
    /// </summary>
    /// <param name="criteria">The search criteria to apply.</param>
    /// <returns>The list of rooms matching the criteria.</returns>
    Task<List<RoomDto>> FilterRoomsAsync(RoomSearchRequest criteria);

    /// <summary>
    /// Determines whether a room is available for a given date range, i.e. it is marked
    /// available and has no overlapping bookings.
    /// </summary>
    /// <param name="roomId">The room's unique identifier.</param>
    /// <param name="checkIn">The desired check-in date.</param>
    /// <param name="checkOut">The desired check-out date.</param>
    /// <returns><c>true</c> if the room is available for the entire date range; otherwise <c>false</c>.</returns>
    Task<bool> IsRoomAvailableAsync(int roomId, DateTime checkIn, DateTime checkOut);
}
