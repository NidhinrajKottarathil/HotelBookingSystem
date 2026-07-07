namespace HotelBooking.API.Extensions;

/// <summary>
/// Registers miscellaneous minimal API endpoints that don't belong to a specific controller.
/// </summary>
public static class EndpointExtensions
{
    /// <summary>
    /// Maps a simple <c>GET /health</c> endpoint that reports service status and the
    /// current UTC timestamp, useful for load balancer/container health probes.
    /// </summary>
    /// <param name="endpoints">The endpoint route builder to map the health check onto.</param>
    /// <returns>The same endpoint route builder, for chaining.</returns>
    public static IEndpointRouteBuilder MapHealthCheck(this IEndpointRouteBuilder endpoints)
    {
        endpoints.MapGet("/health", () => Results.Ok(new 
        { 
            status = "Healthy", 
            timestamp = DateTime.UtcNow 
        }))
        .WithName("Health")
        .WithTags("Health")
        .Produces(200);

        return endpoints;
    }
}
