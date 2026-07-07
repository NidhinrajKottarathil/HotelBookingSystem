using Microsoft.AspNetCore.Mvc;
using HotelBooking.API.Services.Interfaces;
using HotelBooking.Model.DTOs.Auth;

namespace HotelBooking.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController(IAuthService authService) : ControllerBase
{
    private readonly IAuthService _authService = authService;

    [HttpPost("login")]
    public async Task<ActionResult<LoginResponse>> Login([FromBody] LoginRequest request)
    {
        if (string.IsNullOrEmpty(request.Email) || string.IsNullOrEmpty(request.Password))
            return BadRequest(new { message = "Email and password are required" });

        var result = await _authService.LoginAsync(request);
        if (result == null)
            return Unauthorized(new { message = "Invalid email or password" });

        return Ok(result);
    }

    [HttpPost("register")]
    public async Task<ActionResult<LoginResponse>> Register([FromBody] RegisterRequest request)
    {
        if (string.IsNullOrEmpty(request.Email) || string.IsNullOrEmpty(request.Password))
            return BadRequest(new { message = "Email and password are required" });

        var result = await _authService.RegisterAsync(request);
        if (result == null)
            return BadRequest(new { message = "Registration failed - email may already exist" });

        return Ok(result);
    }

    [HttpGet("verify")]
    public async Task<ActionResult<object>> Verify()
    {
        var authHeader = Request.Headers.Authorization.ToString();
        if (string.IsNullOrEmpty(authHeader) || !authHeader.StartsWith("Bearer "))
            return Unauthorized(new { message = "Missing or invalid token" });

        var token = authHeader.Substring("Bearer ".Length);
        var (isValid, userId) = await _authService.VerifyTokenAsync(token);

        if (!isValid)
            return Unauthorized(new { message = "Invalid token" });

        return Ok(new { isValid = true, userId = userId });
    }
}
