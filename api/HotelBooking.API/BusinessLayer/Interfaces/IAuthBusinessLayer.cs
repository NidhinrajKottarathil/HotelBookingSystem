using HotelBooking.Model.DTOs.Auth;

namespace HotelBooking.API.BusinessLayer.Interfaces;

/// <summary>
/// Encapsulates authentication business rules: credential validation, user
/// registration, and password hashing.
/// </summary>
public interface IAuthBusinessLayer
{
    /// <summary>
    /// Looks up a user by email and validates the supplied password against the stored hash.
    /// </summary>
    /// <param name="email">The email address to look up.</param>
    /// <param name="password">The plain-text password to validate.</param>
    /// <returns>The user's profile and a freshly issued JWT if the credentials match, otherwise <c>null</c>.</returns>
    Task<LoginResponse?> ValidateAndLoginAsync(string email, string password);

    /// <summary>
    /// Creates a new customer account if the email is not already registered.
    /// </summary>
    /// <param name="request">The registration details, including the plain-text password to hash.</param>
    /// <returns>The newly created user's profile and a freshly issued JWT, or <c>null</c> if the email is already in use.</returns>
    Task<LoginResponse?> RegisterNewUserAsync(RegisterRequest request);

    /// <summary>
    /// Verifies a plain-text password against a BCrypt hash.
    /// </summary>
    /// <param name="password">The plain-text password supplied by the caller.</param>
    /// <param name="hash">The stored BCrypt hash to compare against.</param>
    /// <returns><c>true</c> if the password matches the hash; otherwise <c>false</c>.</returns>
    bool ValidatePassword(string password, string hash);

    /// <summary>
    /// Hashes a plain-text password using BCrypt with a randomly generated salt.
    /// </summary>
    /// <param name="password">The plain-text password to hash.</param>
    /// <returns>The resulting BCrypt hash string.</returns>
    string HashPassword(string password);
}
