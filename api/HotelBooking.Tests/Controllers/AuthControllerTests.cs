using HotelBooking.API.Controllers;
using HotelBooking.API.Services.Interfaces;
using HotelBooking.Model.DTOs.Auth;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Moq;

namespace HotelBooking.Tests.Controllers
{
    [TestClass]
    public class AuthControllerTests
    {
        private Mock<IAuthService> _authServiceMock = null!;
        private AuthController _controller = null!;

        [TestInitialize]
        public void Setup()
        {
            _authServiceMock = new Mock<IAuthService>();

            _controller = new AuthController(_authServiceMock.Object);

            _controller.ControllerContext = new ControllerContext
            {
                HttpContext = new DefaultHttpContext()
            };
        }

        #region Login Tests

        [TestMethod]
        public async Task Login_ReturnsBadRequest_WhenEmailIsMissing()
        {
            // Arrange
            var request = new LoginRequest
            {
                Email = "",
                Password = "password"
            };

            // Act
            var result = await _controller.Login(request);

            // Assert
            Assert.IsInstanceOfType(result.Result, typeof(BadRequestObjectResult));
        }

        [TestMethod]
        public async Task Login_ReturnsUnauthorized_WhenCredentialsAreInvalid()
        {
            // Arrange
            var request = new LoginRequest            {
                Email = "test@test.com",
                Password = "password"
            };

            _authServiceMock
                .Setup(x => x.LoginAsync(request))
                .ReturnsAsync((LoginResponse?)null);

            // Act
            var result = await _controller.Login(request);

            // Assert
            Assert.IsInstanceOfType(result.Result, typeof(UnauthorizedObjectResult));
        }

        [TestMethod]
        public async Task Login_ReturnsOk_WhenCredentialsAreValid()
        {
            // Arrange
            var request = new LoginRequest
            {
                Email = "test@test.com",
                Password = "password"
            };

            var response = new LoginResponse
            {
                Token = "jwt-token"
            };

            _authServiceMock
                .Setup(x => x.LoginAsync(request))
                .ReturnsAsync(response);

            // Act
            var result = await _controller.Login(request);

            // Assert
            var okResult = result.Result as OkObjectResult;

            Assert.IsNotNull(okResult);
            Assert.AreEqual(StatusCodes.Status200OK, okResult.StatusCode);
            Assert.AreEqual(response, okResult.Value);
        }

        #endregion

        #region Register Tests

        [TestMethod]
        public async Task Register_ReturnsBadRequest_WhenEmailIsMissing()
        {
            // Arrange
            var request = new RegisterRequest
            {
                Email = "",
                Password = "password"
            };

            // Act
            var result = await _controller.Register(request);

            // Assert
            Assert.IsInstanceOfType(result.Result, typeof(BadRequestObjectResult));
        }

        [TestMethod]
        public async Task Register_ReturnsBadRequest_WhenRegistrationFails()
        {
            // Arrange
            var request = new RegisterRequest
            {
                Email = "test@test.com",
                Password = "password"
            };

            _authServiceMock
                .Setup(x => x.RegisterAsync(request))
                .ReturnsAsync((LoginResponse?)null);

            // Act
            var result = await _controller.Register(request);

            // Assert
            Assert.IsInstanceOfType(result.Result, typeof(BadRequestObjectResult));
        }

        [TestMethod]
        public async Task Register_ReturnsOk_WhenRegistrationSucceeds()
        {
            // Arrange
            var request = new RegisterRequest
            {
                Email = "test@test.com",
                Password = "password"
            };

            var response = new LoginResponse
            {
                Token = "jwt-token"
            };

            _authServiceMock
                .Setup(x => x.RegisterAsync(request))
                .ReturnsAsync(response);

            // Act
            var result = await _controller.Register(request);

            // Assert
            var okResult = result.Result as OkObjectResult;

            Assert.IsNotNull(okResult);
            Assert.AreEqual(StatusCodes.Status200OK, okResult.StatusCode);
            Assert.AreEqual(response, okResult.Value);
        }

        #endregion

        #region Verify Tests

        [TestMethod]
        public async Task Verify_ReturnsUnauthorized_WhenAuthorizationHeaderIsMissing()
        {
            // Act
            var result = await _controller.Verify();

            // Assert
            Assert.IsInstanceOfType(result.Result, typeof(UnauthorizedObjectResult));
        }

        [TestMethod]
        public async Task Verify_ReturnsUnauthorized_WhenTokenIsInvalid()
        {
            // Arrange
            _controller.Request.Headers.Authorization = "Bearer invalid-token";

            _authServiceMock
                .Setup(x => x.VerifyTokenAsync("invalid-token"))
                .ReturnsAsync((false, 0));

            // Act
            var result = await _controller.Verify();

            // Assert
            Assert.IsInstanceOfType(result.Result, typeof(UnauthorizedObjectResult));
        }

        [TestMethod]
        public async Task Verify_ReturnsOk_WhenTokenIsValid()
        {
            // Arrange
            _controller.Request.Headers.Authorization = "Bearer valid-token";

            _authServiceMock
                .Setup(x => x.VerifyTokenAsync("valid-token"))
                .ReturnsAsync((true, 5));

            // Act
            var result = await _controller.Verify();

            // Assert
            var okResult = result.Result as OkObjectResult;

            Assert.IsNotNull(okResult);
            Assert.AreEqual(StatusCodes.Status200OK, okResult.StatusCode);
        }

        #endregion
    }
}