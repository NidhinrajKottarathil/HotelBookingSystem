using HotelBooking.API.Controllers;
using HotelBooking.API.Services.Interfaces;
using HotelBooking.Model.DTOs.Room;
using Microsoft.AspNetCore.Mvc;
using Moq;

namespace HotelBooking.Tests.Controllers
{
    [TestClass]
    public class RoomsControllerTests
    {
        private Mock<IRoomService> _roomServiceMock = null!;
        private RoomsController _controller = null!;

        [TestInitialize]
        public void Setup()
        {
            _roomServiceMock = new Mock<IRoomService>();
            _controller = new RoomsController(_roomServiceMock.Object);
        }

        #region GetRooms

        [TestMethod]
        public async Task GetRooms_ReturnsOk_WithListOfRooms()
        {
            // Arrange
            var rooms = new List<RoomDto>
            {
                new RoomDto
                {
                    Id = 1,
                    RoomNumber = "101"
                },
                new RoomDto
                {
                    Id = 2,
                    RoomNumber = "102"
                }
            };

            _roomServiceMock
                .Setup(x => x.GetAllRoomsAsync())
                .ReturnsAsync(rooms);

            // Act
            var result = await _controller.GetRooms();

            // Assert
            var okResult = result.Result as OkObjectResult;

            Assert.IsNotNull(okResult);
            Assert.AreEqual(200, okResult.StatusCode);
            Assert.AreEqual(rooms, okResult.Value);

            _roomServiceMock.Verify(x => x.GetAllRoomsAsync(), Times.Once);
        }

        #endregion

        #region GetRoom

        [TestMethod]
        public async Task GetRoom_ReturnsOk_WhenRoomExists()
        {
            // Arrange
            var room = new RoomDto
            {
                Id = 1,
                RoomNumber = "101"
            };

            _roomServiceMock
                .Setup(x => x.GetRoomByIdAsync(1))
                .ReturnsAsync(room);

            // Act
            var result = await _controller.GetRoom(1);

            // Assert
            var okResult = result.Result as OkObjectResult;

            Assert.IsNotNull(okResult);
            Assert.AreEqual(200, okResult.StatusCode);
            Assert.AreEqual(room, okResult.Value);

            _roomServiceMock.Verify(x => x.GetRoomByIdAsync(1), Times.Once);
        }

        [TestMethod]
        public async Task GetRoom_ReturnsNotFound_WhenRoomDoesNotExist()
        {
            // Arrange
            _roomServiceMock
                .Setup(x => x.GetRoomByIdAsync(1))
                .ReturnsAsync((RoomDto?)null);

            // Act
            var result = await _controller.GetRoom(1);

            // Assert
            Assert.IsInstanceOfType(result.Result, typeof(NotFoundResult));

            _roomServiceMock.Verify(x => x.GetRoomByIdAsync(1), Times.Once);
        }

        #endregion

        #region SearchRooms

        [TestMethod]
        public async Task SearchRooms_ReturnsOk_WithMatchingRooms()
        {
            // Arrange
            var request = new RoomSearchRequest
            {
                // Populate properties as needed
            };

            var rooms = new List<RoomDto>
            {
                new RoomDto
                {
                    Id = 1,
                    RoomNumber = "201"
                }
            };

            _roomServiceMock
                .Setup(x => x.SearchRoomsAsync(request))
                .ReturnsAsync(rooms);

            // Act
            var result = await _controller.SearchRooms(request);

            // Assert
            var okResult = result.Result as OkObjectResult;

            Assert.IsNotNull(okResult);
            Assert.AreEqual(200, okResult.StatusCode);
            Assert.AreEqual(rooms, okResult.Value);

            _roomServiceMock.Verify(x => x.SearchRoomsAsync(request), Times.Once);
        }

        #endregion
    }
}