using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using HotelBooking.Model.Entities;

namespace HotelBooking.API.Data.Configurations;

/// <summary>
/// EF Core entity type configuration for <see cref="Booking"/>.
/// Defines the primary key and decimal precision for pricing.
/// </summary>
public class BookingConfiguration : IEntityTypeConfiguration<Booking>
{
    /// <summary>
    /// Applies all configuration for the <see cref="Booking"/> entity: primary key
    /// and column constraints.
    /// </summary>
    /// <param name="builder">The builder used to configure the <see cref="Booking"/> entity.</param>
    public void Configure(EntityTypeBuilder<Booking> builder)
    {
        ConfigureKey(builder);
        ConfigureProperties(builder);
    }

    /// <summary>
    /// Configures the primary key for the <see cref="Booking"/> entity.
    /// </summary>
    /// <param name="builder">The builder used to configure the <see cref="Booking"/> entity.</param>
    private static void ConfigureKey(EntityTypeBuilder<Booking> builder)
    {
        builder.HasKey(b => b.Id);
    }

    /// <summary>
    /// Configures column-level constraints for the <see cref="Booking"/> entity,
    /// specifically the decimal precision used for <see cref="Booking.TotalPrice"/>.
    /// </summary>
    /// <param name="builder">The builder used to configure the <see cref="Booking"/> entity.</param>
    private static void ConfigureProperties(EntityTypeBuilder<Booking> builder)
    {
        builder.Property(b => b.TotalPrice)
            .HasPrecision(10, 2);
    }
}
