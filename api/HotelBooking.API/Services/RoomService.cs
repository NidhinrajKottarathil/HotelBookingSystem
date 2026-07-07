using HotelBooking.API.BusinessLayer.Interfaces;
using HotelBooking.API.Data;
using HotelBooking.API.Services.Interfaces;
using HotelBooking.Model.DTOs.Room;
using Microsoft.EntityFrameworkCore;

namespace HotelBooking.API.Services;

/// <summary>
/// Application-level room service consumed by <see cref="Controllers.RoomsController"/>.
/// Delegates all business rules to <see cref="IRoomBusinessLayer"/>.
/// </summary>
/// <remarks>
/// Initializes a new instance of <see cref="RoomService"/>.
/// </remarks>
/// <param name="dbContext">The database context (reserved for future direct queries; current logic delegates entirely to <paramref name="roomBusinessLayer"/>).</param>
/// <param name="roomBusinessLayer">The business layer handling room availability and search logic.</param>
public class RoomService(HotelBookingDbContext dbContext, IRoomBusinessLayer roomBusinessLayer) : IRoomService
{
    private readonly HotelBookingDbContext _dbContext = dbContext;
    private readonly IRoomBusinessLayer _roomBusinessLayer = roomBusinessLayer;

    /// <summary>
    /// Retrieves all currently available rooms.
    /// </summary>
    /// <returns>The list of available rooms.</returns>
    public async Task<List<RoomDto>> GetAllRoomsAsync()
    {
        return await _roomBusinessLayer.GetAvailableRoomsAsync();
    }

    /// <summary>
    /// Retrieves a single room's details by id.
    /// </summary>
    /// <param name="id">The room's unique identifier.</param>
    /// <returns>The room's details, or <c>null</c> if not found.</returns>
    public async Task<RoomDto?> GetRoomByIdAsync(int id)
    {
        return await _roomBusinessLayer.GetRoomDetailsAsync(id);
    }

    /// <summary>
    /// Searches available rooms using the given filter criteria.
    /// </summary>
    /// <param name="request">The search criteria (guests, type, max price).</param>
    /// <returns>The list of rooms matching the criteria.</returns>
    public async Task<List<RoomDto>> SearchRoomsAsync(RoomSearchRequest request)
    {
        return await _roomBusinessLayer.FilterRoomsAsync(request);
    }
}
