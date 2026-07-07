using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.IdentityModel.Tokens;
using HotelBooking.API.Services.Interfaces;

namespace HotelBooking.API.Services;

/// <summary>
/// Issues and validates JWTs using the signing key, issuer, audience, and expiry
/// configured under the <c>Jwt</c> configuration section.
/// </summary>
public class JwtTokenService : IJwtTokenService
{
    private readonly IConfiguration _configuration;

    /// <summary>
    /// Initializes a new instance of <see cref="JwtTokenService"/>.
    /// </summary>
    /// <param name="configuration">The application configuration containing the <c>Jwt</c> section.</param>
    public JwtTokenService(IConfiguration configuration) => _configuration = configuration;

    /// <summary>
    /// Generates a signed JWT access token embedding the user's id, email, name, and role as claims.
    /// </summary>
    /// <param name="userId">The unique identifier of the user.</param>
    /// <param name="email">The user's email address.</param>
    /// <param name="fullName">The user's display name.</param>
    /// <param name="role">The user's role (e.g. "Customer" or "Staff").</param>
    /// <returns>The encoded JWT string, signed with HMAC-SHA256 and expiring after <c>Jwt:ExpirationMinutes</c>.</returns>
    public string GenerateToken(int userId, string email, string fullName, string role)
    {
        var jwtSettings = _configuration.GetSection("Jwt");
        var secretKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtSettings["SecretKey"]!));
        var signingCredentials = new SigningCredentials(secretKey, SecurityAlgorithms.HmacSha256);

        var claims = new[]
        {
            new Claim(ClaimTypes.NameIdentifier, userId.ToString()),
            new Claim(ClaimTypes.Email, email),
            new Claim(ClaimTypes.Name, fullName),
            new Claim(ClaimTypes.Role, role)
        };

        var token = new JwtSecurityToken(
            issuer: jwtSettings["Issuer"],
            audience: jwtSettings["Audience"],
            claims: claims,
            expires: DateTime.UtcNow.AddMinutes(int.Parse(jwtSettings["ExpirationMinutes"]!)),
            signingCredentials: signingCredentials
        );

        return new JwtSecurityTokenHandler().WriteToken(token);
    }

    /// <summary>
    /// Validates a JWT's signature, issuer, audience, and expiry, and extracts the user id if valid.
    /// </summary>
    /// <param name="token">The raw JWT string (without the "Bearer " prefix).</param>
    /// <returns>
    /// A tuple where <c>IsValid</c> indicates whether the token passed validation, and
    /// <c>UserId</c> contains the authenticated user's id (or 0 if invalid or validation threw).
    /// </returns>
    public Task<(bool IsValid, int UserId)> VerifyTokenAsync(string token)
    {
        try
        {
            var tokenHandler = new JwtSecurityTokenHandler();
            var jwtSettings = _configuration.GetSection("Jwt");
            var key = Encoding.UTF8.GetBytes(jwtSettings["SecretKey"]!);

            tokenHandler.ValidateToken(token, new TokenValidationParameters
            {
                ValidateIssuerSigningKey = true,
                IssuerSigningKey = new SymmetricSecurityKey(key),
                ValidateIssuer = true,
                ValidIssuer = jwtSettings["Issuer"],
                ValidateAudience = true,
                ValidAudience = jwtSettings["Audience"],
                ValidateLifetime = true,
                ClockSkew = TimeSpan.Zero
            }, out SecurityToken validatedToken);

            var jwtToken = (JwtSecurityToken)validatedToken;
            var userIdClaim = jwtToken.Claims.FirstOrDefault(x => x.Type == ClaimTypes.NameIdentifier);

            if (userIdClaim != null && int.TryParse(userIdClaim.Value, out var userId))
                return Task.FromResult((true, userId));

            return Task.FromResult((false, 0));
        }
        catch
        {
            return Task.FromResult((false, 0));
        }
    }
}
