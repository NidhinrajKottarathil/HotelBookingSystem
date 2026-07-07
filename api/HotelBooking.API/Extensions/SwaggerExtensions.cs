namespace HotelBooking.API.Extensions;

/// <summary>
/// Registers and configures Swagger/OpenAPI documentation and the Swagger UI.
/// </summary>
public static class SwaggerExtensions
{
    /// <summary>
    /// Registers the services required to generate OpenAPI documents (minimal API
    /// endpoint explorer and Swagger generator).
    /// </summary>
    /// <param name="services">The service collection to add the services to.</param>
    /// <returns>The same service collection, for chaining.</returns>
    public static IServiceCollection AddSwaggerDocumentation(this IServiceCollection services)
    {
        services.AddEndpointsApiExplorer();
        services.AddSwaggerGen();

        return services;
    }

    /// <summary>
    /// Enables the Swagger JSON endpoint and Swagger UI, but only in the Development environment.
    /// </summary>
    /// <param name="app">The application builder to configure.</param>
    /// <param name="environment">The current hosting environment, used to gate Swagger to Development only.</param>
    /// <returns>The same application builder, for chaining.</returns>
    public static IApplicationBuilder UseSwaggerDocumentation(this IApplicationBuilder app, IWebHostEnvironment environment)
    {
        if (environment.IsDevelopment())
        {
            app.UseSwagger();
            app.UseSwaggerUI();
        }

        return app;
    }
}
