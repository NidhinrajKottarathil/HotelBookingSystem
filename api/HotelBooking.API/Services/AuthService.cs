using HotelBooking.API.Services.Interfaces;
using HotelBooking.API.BusinessLayer.Interfaces;
using HotelBooking.Model.DTOs.Auth;

namespace HotelBooking.API.Services;

/// <summary>
/// Application-level authentication service consumed by <see cref="Controllers.AuthController"/>.
/// Delegates credential validation/registration to <see cref="IAuthBusinessLayer"/> and
/// token operations to <see cref="IJwtTokenService"/>.
/// </summary>
/// <remarks>
/// Initializes a new instance of <see cref="AuthService"/>.
/// </remarks>
/// <param name="authBusinessLayer">The business layer handling credential validation and registration.</param>
/// <param name="jwtTokenService">The service used to generate and verify JWTs.</param>
public class AuthService(IAuthBusinessLayer authBusinessLayer, IJwtTokenService jwtTokenService) : IAuthService
{
    private readonly IAuthBusinessLayer _authBusinessLayer = authBusinessLayer;
    private readonly IJwtTokenService _jwtTokenService = jwtTokenService;

    /// <summary>
    /// Authenticates a user using the given email and password.
    /// </summary>
    /// <param name="request">The login credentials.</param>
    /// <returns>The authenticated user's profile and JWT, or <c>null</c> if the credentials are invalid.</returns>
    public async Task<LoginResponse?> LoginAsync(LoginRequest request)
    {
        return await _authBusinessLayer.ValidateAndLoginAsync(request.Email, request.Password);
    }

    /// <summary>
    /// Registers a new customer account.
    /// </summary>
    /// <param name="request">The new user's registration details.</param>
    /// <returns>The newly created user's profile and JWT, or <c>null</c> if the email is already registered.</returns>
    public async Task<LoginResponse?> RegisterAsync(RegisterRequest request)
    {
        return await _authBusinessLayer.RegisterNewUserAsync(request);
    }

    /// <summary>
    /// Validates a JWT and extracts the authenticated user id.
    /// </summary>
    /// <param name="token">The raw JWT string.</param>
    /// <returns>A tuple indicating whether the token is valid and, if so, the associated user id.</returns>
    public async Task<(bool IsValid, int UserId)> VerifyTokenAsync(string token)
    {
        return await _jwtTokenService.VerifyTokenAsync(token);
    }

    /// <summary>
    /// Generates a signed JWT for the given user details.
    /// </summary>
    /// <param name="userId">The unique identifier of the user.</param>
    /// <param name="email">The user's email address.</param>
    /// <param name="fullName">The user's display name.</param>
    /// <param name="role">The user's role.</param>
    /// <returns>The encoded JWT string.</returns>
    public string GenerateJwtToken(int userId, string email, string fullName, string role)
    {
        return _jwtTokenService.GenerateToken(userId, email, fullName, role);
    }
}
