using HotelBooking.Model.DTOs.Auth;

namespace HotelBooking.API.Services.Interfaces;

/// <summary>
/// Application-level authentication service exposed to controllers. Delegates
/// credential validation and persistence to <c>IAuthBusinessLayer</c>
/// and token operations to <see cref="IJwtTokenService"/>.
/// </summary>
public interface IAuthService
{
    /// <summary>
    /// Authenticates a user with the given email and password.
    /// </summary>
    /// <param name="request">The login credentials.</param>
    /// <returns>The authenticated user's profile and JWT, or <c>null</c> if the credentials are invalid.</returns>
    Task<LoginResponse?> LoginAsync(LoginRequest request);

    /// <summary>
    /// Registers a new customer account.
    /// </summary>
    /// <param name="request">The new user's registration details.</param>
    /// <returns>The newly created user's profile and JWT, or <c>null</c> if the email is already registered.</returns>
    Task<LoginResponse?> RegisterAsync(RegisterRequest request);

    /// <summary>
    /// Validates a JWT and extracts the authenticated user id.
    /// </summary>
    /// <param name="token">The raw JWT string.</param>
    /// <returns>A tuple indicating whether the token is valid and, if so, the associated user id.</returns>
    Task<(bool IsValid, int UserId)> VerifyTokenAsync(string token);

    /// <summary>
    /// Generates a signed JWT for the given user details.
    /// </summary>
    /// <param name="userId">The unique identifier of the user.</param>
    /// <param name="email">The user's email address.</param>
    /// <param name="fullName">The user's display name.</param>
    /// <param name="role">The user's role.</param>
    /// <returns>The encoded JWT string.</returns>
    string GenerateJwtToken(int userId, string email, string fullName, string role);
}
