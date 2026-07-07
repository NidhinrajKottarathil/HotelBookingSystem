namespace HotelBooking.Model.DTOs.Dashboard;

public class DashboardStatisticsDto
{
    public int TotalBookings { get; set; }
    public int CheckedInGuests { get; set; }
    public int AvailableRooms { get; set; }
    public decimal TodayRevenue { get; set; }
    public decimal MonthlyRevenue { get; set; }
    public List<BookingStatDto> RecentBookings { get; set; } = new();
    public List<RoomStatDto> RoomStats { get; set; } = new();
}

public class BookingStatDto
{
    public int BookingId { get; set; }
    public string GuestName { get; set; } = string.Empty;
    public string RoomNumber { get; set; } = string.Empty;
    public DateTime CheckInDate { get; set; }
    public DateTime CheckOutDate { get; set; }
    public decimal TotalPrice { get; set; }
}

public class RoomStatDto
{
    public int RoomId { get; set; }
    public string RoomNumber { get; set; } = string.Empty;
    public string Type { get; set; } = string.Empty;
    public bool IsOccupied { get; set; }
    public decimal PricePerNight { get; set; }
}
