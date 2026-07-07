using HotelBooking.API.BusinessLayer.Interfaces;
using HotelBooking.API.Data;
using HotelBooking.API.Services.Interfaces;
using HotelBooking.Model.DTOs.Auth;
using HotelBooking.Model.Entities;
using Microsoft.EntityFrameworkCore;

namespace HotelBooking.API.BusinessLayer;

/// <summary>
/// Implements authentication business rules: credential validation against
/// BCrypt-hashed passwords, user registration, and JWT issuance.
/// </summary>
/// <param name="dbContext">The database context used to look up and persist <see cref="User"/> records.</param>
/// <param name="jwtTokenService">The service used to issue JWTs for authenticated/newly registered users.</param>
public class AuthBusinessLayer(HotelBookingDbContext dbContext, IJwtTokenService jwtTokenService) : IAuthBusinessLayer
{
    private readonly HotelBookingDbContext _dbContext = dbContext;
    private readonly IJwtTokenService _jwtTokenService = jwtTokenService;

    /// <summary>
    /// Looks up a user by email and validates the supplied password against the stored hash.
    /// </summary>
    /// <param name="email">The email address to look up.</param>
    /// <param name="password">The plain-text password to validate.</param>
    /// <returns>The user's profile and a freshly issued JWT if the credentials match, otherwise <c>null</c>.</returns>
    public async Task<LoginResponse?> ValidateAndLoginAsync(string email, string password)
    {
        var user = await _dbContext.Users.FirstOrDefaultAsync(u => u.Email == email);
        
        if (user == null || !ValidatePassword(password, user.PasswordHash))
            return null;

        var token = _jwtTokenService.GenerateToken(user.Id, user.Email, user.FullName, user.Role.ToString());

        return ToLoginResponse(user, token);
    }

    /// <summary>
    /// Creates a new customer account if the email is not already registered.
    /// </summary>
    /// <param name="request">The registration details, including the plain-text password to hash.</param>
    /// <returns>The newly created user's profile and a freshly issued JWT, or <c>null</c> if the email is already in use.</returns>
    public async Task<LoginResponse?> RegisterNewUserAsync(RegisterRequest request)
    {
        var existingUser = await _dbContext.Users.FirstOrDefaultAsync(u => u.Email == request.Email);
        if (existingUser != null)
            return null;

        var user = new User
        {
            Email = request.Email,
            FullName = request.FullName,
            PhoneNumber = request.PhoneNumber,
            PasswordHash = HashPassword(request.Password),
            Role = UserRole.Customer,
            CreatedAt = DateTime.UtcNow
        };

        _dbContext.Users.Add(user);
        await _dbContext.SaveChangesAsync();

        var token = _jwtTokenService.GenerateToken(user.Id, user.Email, user.FullName, user.Role.ToString());

        return ToLoginResponse(user, token);
    }

    /// <summary>
    /// Verifies a plain-text password against a BCrypt hash.
    /// </summary>
    /// <param name="password">The plain-text password supplied by the caller.</param>
    /// <param name="hash">The stored BCrypt hash to compare against.</param>
    /// <returns><c>true</c> if the password matches the hash; otherwise <c>false</c>.</returns>
    public bool ValidatePassword(string password, string hash)
    {
        return BCrypt.Net.BCrypt.Verify(password, hash);
    }

    /// <summary>
    /// Hashes a plain-text password using BCrypt with a randomly generated salt.
    /// </summary>
    /// <param name="password">The plain-text password to hash.</param>
    /// <returns>The resulting BCrypt hash string.</returns>
    public string HashPassword(string password)
    {
        return BCrypt.Net.BCrypt.HashPassword(password);
    }

    /// <summary>
    /// Maps a <see cref="User"/> entity and an issued JWT into the <see cref="LoginResponse"/>
    /// contract returned to callers after a successful login or registration.
    /// </summary>
    /// <param name="user">The authenticated or newly registered user.</param>
    /// <param name="token">The JWT issued for this user.</param>
    /// <returns>The populated <see cref="LoginResponse"/>.</returns>
    private static LoginResponse ToLoginResponse(User user, string token)
    {
        return new LoginResponse
        {
            Id = user.Id,
            Email = user.Email,
            FullName = user.FullName,
            PhoneNumber = user.PhoneNumber,
            Role = user.Role.ToString(),
            Token = token
        };
    }
}
