using System.Security.Claims;

namespace HotelBooking.API.Services.Interfaces;

/// <summary>
/// Issues and validates JSON Web Tokens (JWTs) used to authenticate API requests.
/// </summary>
public interface IJwtTokenService
{
    /// <summary>
    /// Generates a signed JWT access token embedding the user's identity and role.
    /// </summary>
    /// <param name="userId">The unique identifier of the user.</param>
    /// <param name="email">The user's email address, stored as the <see cref="ClaimTypes.Email"/> claim.</param>
    /// <param name="fullName">The user's display name, stored as the <see cref="ClaimTypes.Name"/> claim.</param>
    /// <param name="role">The user's role (e.g. "Customer" or "Staff"), stored as the <see cref="ClaimTypes.Role"/> claim.</param>
    /// <returns>The encoded JWT string.</returns>
    string GenerateToken(int userId, string email, string fullName, string role);

    /// <summary>
    /// Validates a JWT's signature, issuer, audience, and expiry, and extracts the user id if valid.
    /// </summary>
    /// <param name="token">The raw JWT string (without the "Bearer " prefix).</param>
    /// <returns>
    /// A tuple where <c>IsValid</c> indicates whether the token passed validation, and
    /// <c>UserId</c> contains the authenticated user's id (or 0 if invalid).
    /// </returns>
    Task<(bool IsValid, int UserId)> VerifyTokenAsync(string token);
}
