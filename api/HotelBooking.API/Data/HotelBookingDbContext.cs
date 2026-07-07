using Microsoft.EntityFrameworkCore;
using HotelBooking.API.Data.Configurations;
using HotelBooking.Model.Entities;

namespace HotelBooking.API.Data;

/// <summary>
/// EF Core database context for the Hotel Booking application. Exposes the
/// <see cref="Users"/>, <see cref="Rooms"/>, and <see cref="Bookings"/> tables and
/// applies all <see cref="IEntityTypeConfiguration{TEntity}"/> implementations found
/// under <c>Data.Configurations</c>.
/// </summary>
/// <param name="options">The options used to configure this context (e.g. connection string, provider).</param>
public class HotelBookingDbContext(DbContextOptions<HotelBookingDbContext> options) : DbContext(options)
{
    /// <summary>The registered users (customers and staff).</summary>
    public DbSet<User> Users { get; set; } = null!;

    /// <summary>The hotel's bookable rooms.</summary>
    public DbSet<Room> Rooms { get; set; } = null!;

    /// <summary>The bookings made by users against rooms.</summary>
    public DbSet<Booking> Bookings { get; set; } = null!;

    /// <summary>
    /// Applies the entity type configurations (<see cref="UserConfiguration"/>,
    /// <see cref="RoomConfiguration"/>, <see cref="BookingConfiguration"/>) to the model.
    /// </summary>
    /// <param name="modelBuilder">The builder used to construct the EF Core model for this context.</param>
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.ApplyConfiguration(new UserConfiguration());
        modelBuilder.ApplyConfiguration(new RoomConfiguration());
        modelBuilder.ApplyConfiguration(new BookingConfiguration());
    }
}
