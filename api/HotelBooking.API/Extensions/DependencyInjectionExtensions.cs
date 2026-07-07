using HotelBooking.API.Services;
using HotelBooking.API.Services.Interfaces;
using HotelBooking.API.BusinessLayer;
using HotelBooking.API.BusinessLayer.Interfaces;

namespace HotelBooking.API.Extensions;

/// <summary>
/// Registers the application's service and business-layer dependencies with the DI container.
/// </summary>
public static class DependencyInjectionExtensions
{
    /// <summary>
    /// Registers all application services (infrastructure, application-level services,
    /// and business layer implementations) with scoped lifetimes.
    /// </summary>
    /// <param name="services">The service collection to register dependencies with.</param>
    /// <returns>The same service collection, for chaining.</returns>
    public static IServiceCollection AddApplicationServices(this IServiceCollection services)
    {
        // Infrastructure Services
        services.AddScoped<IJwtTokenService, JwtTokenService>();

        // Application Services
        services.AddScoped<IAuthService, AuthService>();
        services.AddScoped<IRoomService, RoomService>();
        // services.AddScoped<IBookingService, BookingService>(); // Add when implemented

        // Business Layer
        services.AddScoped<IAuthBusinessLayer, AuthBusinessLayer>();
        services.AddScoped<IRoomBusinessLayer, RoomBusinessLayer>();
        // services.AddScoped<IBookingBusinessLayer, BookingBusinessLayer>(); // Add when implemented

        return services;
    }
}
