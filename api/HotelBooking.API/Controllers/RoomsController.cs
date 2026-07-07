using Microsoft.AspNetCore.Mvc;
using HotelBooking.API.Services.Interfaces;
using HotelBooking.Model.DTOs.Room;

namespace HotelBooking.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class RoomsController(IRoomService roomService) : ControllerBase
{
    private readonly IRoomService _roomService = roomService;

    [HttpGet]
    public async Task<ActionResult<List<RoomDto>>> GetRooms()
    {
        var rooms = await _roomService.GetAllRoomsAsync();
        return Ok(rooms);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<RoomDto>> GetRoom(int id)
    {
        var room = await _roomService.GetRoomByIdAsync(id);
        if (room == null)
            return NotFound();

        return Ok(room);
    }

    [HttpPost("search")]
    public async Task<ActionResult<List<RoomDto>>> SearchRooms([FromBody] RoomSearchRequest request)
    {
        var rooms = await _roomService.SearchRoomsAsync(request);
        return Ok(rooms);
    }
}
