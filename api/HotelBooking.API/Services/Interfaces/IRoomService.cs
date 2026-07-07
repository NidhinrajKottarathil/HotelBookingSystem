using HotelBooking.Model.DTOs.Room;

namespace HotelBooking.API.Services.Interfaces;

/// <summary>
/// Application-level room service exposed to controllers. Delegates all
/// business rules to <c>IRoomBusinessLayer</c>.
/// </summary>
public interface IRoomService
{
    /// <summary>
    /// Retrieves all currently available rooms.
    /// </summary>
    /// <returns>The list of available rooms.</returns>
    Task<List<RoomDto>> GetAllRoomsAsync();

    /// <summary>
    /// Retrieves a single room's details by id.
    /// </summary>
    /// <param name="id">The room's unique identifier.</param>
    /// <returns>The room's details, or <c>null</c> if not found.</returns>
    Task<RoomDto?> GetRoomByIdAsync(int id);

    /// <summary>
    /// Searches available rooms using the given filter criteria.
    /// </summary>
    /// <param name="request">The search criteria (guests, type, max price).</param>
    /// <returns>The list of rooms matching the criteria.</returns>
    Task<List<RoomDto>> SearchRoomsAsync(RoomSearchRequest request);
}
