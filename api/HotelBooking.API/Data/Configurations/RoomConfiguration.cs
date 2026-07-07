using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using HotelBooking.Model.Entities;

namespace HotelBooking.API.Data.Configurations;

/// <summary>
/// EF Core entity type configuration for <see cref="Room"/>.
/// Defines column constraints and the demo seed data used to bootstrap the Rooms table via migrations.
/// </summary>
public class RoomConfiguration : IEntityTypeConfiguration<Room>
{
    /// <summary>
    /// Applies all configuration for the <see cref="Room"/> entity: primary key,
    /// column constraints, and seed data.
    /// </summary>
    /// <param name="builder">The builder used to configure the <see cref="Room"/> entity.</param>
    public void Configure(EntityTypeBuilder<Room> builder)
    {
        ConfigureKey(builder);
        ConfigureProperties(builder);
        ConfigureSeedData(builder);
    }

    /// <summary>
    /// Configures the primary key for the <see cref="Room"/> entity.
    /// </summary>
    /// <param name="builder">The builder used to configure the <see cref="Room"/> entity.</param>
    private static void ConfigureKey(EntityTypeBuilder<Room> builder)
    {
        builder.HasKey(r => r.Id);
    }

    /// <summary>
    /// Configures column-level constraints for the <see cref="Room"/> entity, such as
    /// required fields, max lengths, and decimal precision for pricing.
    /// </summary>
    /// <param name="builder">The builder used to configure the <see cref="Room"/> entity.</param>
    private static void ConfigureProperties(EntityTypeBuilder<Room> builder)
    {
        builder.Property(r => r.RoomNumber)
            .IsRequired()
            .HasMaxLength(50);

        builder.Property(r => r.Type)
            .IsRequired()
            .HasMaxLength(100);

        builder.Property(r => r.PricePerNight)
            .HasPrecision(10, 2);
    }

    /// <summary>
    /// Seeds three demo rooms (single, double, and suite) so the application has
    /// browsable room data in development/demo environments.
    /// </summary>
    /// <param name="builder">The builder used to configure the <see cref="Room"/> entity.</param>
    private static void ConfigureSeedData(EntityTypeBuilder<Room> builder)
    {
        builder.HasData(
            new Room
            {
                Id = 1,
                RoomNumber = "101",
                Type = "Single",
                PricePerNight = 100m,
                Capacity = 1,
                Description = "Cozy single room",
                IsAvailable = true,
                Rating = 5,
                CreatedAt = new DateTime(2026, 7, 5, 14, 1, 21, 389, DateTimeKind.Utc).AddTicks(4877),
                UpdatedAt = new DateTime(2026, 7, 5, 14, 1, 21, 389, DateTimeKind.Utc).AddTicks(4879)
            },
            new Room
            {
                Id = 2,
                RoomNumber = "102",
                Type = "Double",
                PricePerNight = 150m,
                Capacity = 2,
                Description = "Comfortable double room",
                IsAvailable = true,
                Rating = 5,
                CreatedAt = new DateTime(2026, 7, 5, 14, 1, 21, 389, DateTimeKind.Utc).AddTicks(6294),
                UpdatedAt = new DateTime(2026, 7, 5, 14, 1, 21, 389, DateTimeKind.Utc).AddTicks(6295)
            },
            new Room
            {
                Id = 3,
                RoomNumber = "103",
                Type = "Suite",
                PricePerNight = 250m,
                Capacity = 4,
                Description = "Luxury suite",
                IsAvailable = false,
                Rating = 5,
                CreatedAt = new DateTime(2026, 7, 5, 14, 1, 21, 389, DateTimeKind.Utc).AddTicks(6297),
                UpdatedAt = new DateTime(2026, 7, 5, 14, 1, 21, 389, DateTimeKind.Utc).AddTicks(6297)
            }
        );
    }
}
