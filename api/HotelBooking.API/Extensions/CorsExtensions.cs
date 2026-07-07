namespace HotelBooking.API.Extensions;

/// <summary>
/// Configures Cross-Origin Resource Sharing (CORS) so the front-end SPA can call the API.
/// </summary>
public static class CorsExtensions
{
    /// <summary>
    /// Registers the "AllowReactApp" CORS policy, allowing any method/header and credentials
    /// from the origins listed in the <c>Cors:AllowedOrigins</c> configuration setting
    /// (falling back to the default local dev ports if not configured).
    /// </summary>
    /// <param name="services">The service collection to add the CORS policy to.</param>
    /// <param name="configuration">The application configuration containing <c>Cors:AllowedOrigins</c>.</param>
    /// <returns>The same service collection, for chaining.</returns>
    public static IServiceCollection AddCorsPolicy(this IServiceCollection services, IConfiguration configuration)
    {
        services.AddCors(options =>
        {
            options.AddPolicy("AllowReactApp", policy =>
            {
                policy.WithOrigins(configuration["Cors:AllowedOrigins"]?.Split(",") ?? ["http://localhost:5173", "http://localhost:3000"])
                      .AllowAnyMethod()
                      .AllowAnyHeader()
                      .AllowCredentials();
            });
        });

        return services;
    }
}
