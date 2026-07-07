using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Diagnostics;
using HotelBooking.API.Data;

namespace HotelBooking.API.Extensions;

/// <summary>
/// Registers the EF Core <see cref="HotelBookingDbContext"/> with the DI container.
/// </summary>
public static class DatabaseExtensions
{
    /// <summary>
    /// Registers <see cref="HotelBookingDbContext"/> configured to use SQL Server, using the
    /// <c>ConnectionStrings:DefaultConnection</c> setting (falling back to a local LocalDB
    /// instance if not configured).
    /// </summary>
    /// <param name="services">The service collection to register the database context with.</param>
    /// <param name="configuration">The application configuration containing the connection string.</param>
    /// <returns>The same service collection, for chaining.</returns>
    public static IServiceCollection AddDatabaseServices(this IServiceCollection services, IConfiguration configuration)
    {
        var connectionString = configuration.GetConnectionString("DefaultConnection") 
            ?? "Server=(localdb)\\mssqllocaldb;Database=HotelBookingDb;Trusted_Connection=true;";
        
        services.AddDbContext<HotelBookingDbContext>(options =>
        {
            options.UseSqlServer(connectionString);
            options.ConfigureWarnings(warnings => 
                warnings.Ignore(RelationalEventId.PendingModelChangesWarning));
        });

        return services;
    }
}
