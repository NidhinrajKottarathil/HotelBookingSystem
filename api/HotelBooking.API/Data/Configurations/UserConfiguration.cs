using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using HotelBooking.Model.Entities;

namespace HotelBooking.API.Data.Configurations;

/// <summary>
/// EF Core entity type configuration for <see cref="User"/>.
/// Defines column constraints, the unique email index, and the demo seed data
/// used to bootstrap the Users table via migrations.
/// </summary>
public class UserConfiguration : IEntityTypeConfiguration<User>
{
    /// <summary>
    /// Pre-computed BCrypt hash for the demo password "password123" (work factor 11).
    /// Verified with <c>BCrypt.Net.BCrypt.Verify("password123", SeedPasswordHash) == true</c>.
    /// Hardcoded (not generated via <c>BCrypt.HashPassword</c> at runtime) so the seeded value
    /// stays deterministic across model builds/migrations - <c>BCrypt.HashPassword</c> generates
    /// a new random salt on every call, which would otherwise produce a spurious
    /// <c>PasswordHash</c> diff every time <c>dotnet ef migrations add</c> is run.
    /// </summary>
    private const string SeedPasswordHash = "$2a$11$kjHWlZ.eE64e8vMF/ZRIfuPy2ERVpsGxV5kFqLKaRdiQxhqS4DCue";

    /// <summary>
    /// Applies all configuration for the <see cref="User"/> entity: primary key,
    /// column constraints, indexes, and seed data.
    /// </summary>
    /// <param name="builder">The builder used to configure the <see cref="User"/> entity.</param>
    public void Configure(EntityTypeBuilder<User> builder)
    {
        ConfigureKey(builder);
        ConfigureProperties(builder);
        ConfigureIndexes(builder);
        ConfigureSeedData(builder);
    }

    /// <summary>
    /// Configures the primary key for the <see cref="User"/> entity.
    /// </summary>
    /// <param name="builder">The builder used to configure the <see cref="User"/> entity.</param>
    private static void ConfigureKey(EntityTypeBuilder<User> builder)
    {
        builder.HasKey(u => u.Id);
    }

    /// <summary>
    /// Configures column-level constraints for the <see cref="User"/> entity,
    /// such as required fields and max lengths.
    /// </summary>
    /// <param name="builder">The builder used to configure the <see cref="User"/> entity.</param>
    private static void ConfigureProperties(EntityTypeBuilder<User> builder)
    {
        builder.Property(u => u.Email)
            .IsRequired()
            .HasMaxLength(255);
    }

    /// <summary>
    /// Configures indexes for the <see cref="User"/> entity, including the unique
    /// constraint on <see cref="User.Email"/> relied upon during login and registration
    /// to detect duplicate accounts.
    /// </summary>
    /// <param name="builder">The builder used to configure the <see cref="User"/> entity.</param>
    private static void ConfigureIndexes(EntityTypeBuilder<User> builder)
    {
        builder.HasIndex(u => u.Email)
            .IsUnique();
    }

    /// <summary>
    /// Seeds two demo accounts (a customer and a staff member) so the application
    /// has ready-to-use login credentials in development/demo environments.
    /// Both accounts use <see cref="SeedPasswordHash"/> as the password "password123".
    /// </summary>
    /// <param name="builder">The builder used to configure the <see cref="User"/> entity.</param>
    private static void ConfigureSeedData(EntityTypeBuilder<User> builder)
    {
        builder.HasData(
            new User
            {
                Id = 1,
                Email = "nidhin@demo.com",
                PasswordHash = SeedPasswordHash,
                FullName = "Nidhin Guest",
                PhoneNumber = "+47 93946922",
                Role = UserRole.Customer,
                CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc),
                UpdatedAt = new DateTime(2026, 7, 5, 14, 1, 21, 388, DateTimeKind.Utc).AddTicks(9269)
            },
            new User
            {
                Id = 2,
                Email = "staff@demo.com",
                PasswordHash = SeedPasswordHash,
                FullName = "Staff Manager",
                PhoneNumber = "+47 93946922",
                Role = UserRole.Staff,
                CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc),
                UpdatedAt = new DateTime(2026, 7, 5, 14, 1, 21, 389, DateTimeKind.Utc).AddTicks(541)
            }
        );
    }
}
