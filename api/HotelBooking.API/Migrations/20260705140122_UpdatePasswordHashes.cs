using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace HotelBooking.API.Migrations
{
    /// <inheritdoc />
    public partial class UpdatePasswordHashes : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.UpdateData(
                table: "Rooms",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "CreatedAt", "UpdatedAt" },
                values: new object[] { new DateTime(2026, 7, 5, 14, 1, 21, 389, DateTimeKind.Utc).AddTicks(4877), new DateTime(2026, 7, 5, 14, 1, 21, 389, DateTimeKind.Utc).AddTicks(4879) });

            migrationBuilder.UpdateData(
                table: "Rooms",
                keyColumn: "Id",
                keyValue: 2,
                columns: new[] { "CreatedAt", "UpdatedAt" },
                values: new object[] { new DateTime(2026, 7, 5, 14, 1, 21, 389, DateTimeKind.Utc).AddTicks(6294), new DateTime(2026, 7, 5, 14, 1, 21, 389, DateTimeKind.Utc).AddTicks(6295) });

            migrationBuilder.UpdateData(
                table: "Rooms",
                keyColumn: "Id",
                keyValue: 3,
                columns: new[] { "CreatedAt", "UpdatedAt" },
                values: new object[] { new DateTime(2026, 7, 5, 14, 1, 21, 389, DateTimeKind.Utc).AddTicks(6297), new DateTime(2026, 7, 5, 14, 1, 21, 389, DateTimeKind.Utc).AddTicks(6297) });

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "PasswordHash", "UpdatedAt" },
                values: new object[] { "$2a$11$hGAnQd8V6T8o5lJZPPYNVOLPCN7S0vKp0vGzI2DZOJBVgNF8bY7Ti", new DateTime(2026, 7, 5, 14, 1, 21, 388, DateTimeKind.Utc).AddTicks(9269) });

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 2,
                columns: new[] { "PasswordHash", "UpdatedAt" },
                values: new object[] { "$2a$11$hGAnQd8V6T8o5lJZPPYNVOLPCN7S0vKp0vGzI2DZOJBVgNF8bY7Ti", new DateTime(2026, 7, 5, 14, 1, 21, 389, DateTimeKind.Utc).AddTicks(541) });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.UpdateData(
                table: "Rooms",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "CreatedAt", "UpdatedAt" },
                values: new object[] { new DateTime(2026, 7, 5, 13, 41, 23, 24, DateTimeKind.Utc).AddTicks(8400), new DateTime(2026, 7, 5, 13, 41, 23, 24, DateTimeKind.Utc).AddTicks(8402) });

            migrationBuilder.UpdateData(
                table: "Rooms",
                keyColumn: "Id",
                keyValue: 2,
                columns: new[] { "CreatedAt", "UpdatedAt" },
                values: new object[] { new DateTime(2026, 7, 5, 13, 41, 23, 24, DateTimeKind.Utc).AddTicks(9659), new DateTime(2026, 7, 5, 13, 41, 23, 24, DateTimeKind.Utc).AddTicks(9659) });

            migrationBuilder.UpdateData(
                table: "Rooms",
                keyColumn: "Id",
                keyValue: 3,
                columns: new[] { "CreatedAt", "UpdatedAt" },
                values: new object[] { new DateTime(2026, 7, 5, 13, 41, 23, 24, DateTimeKind.Utc).AddTicks(9662), new DateTime(2026, 7, 5, 13, 41, 23, 24, DateTimeKind.Utc).AddTicks(9662) });

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "PasswordHash", "UpdatedAt" },
                values: new object[] { "$2a$11$XQZw5qHJH5bJxLK5qHJH5OE5qHJH5bJxLK5qHJH5bJxLK5qHJH5e", new DateTime(2026, 7, 5, 13, 41, 23, 24, DateTimeKind.Utc).AddTicks(2894) });

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 2,
                columns: new[] { "PasswordHash", "UpdatedAt" },
                values: new object[] { "$2a$11$XQZw5qHJH5bJxLK5qHJH5OE5qHJH5bJxLK5qHJH5bJxLK5qHJH5e", new DateTime(2026, 7, 5, 13, 41, 23, 24, DateTimeKind.Utc).AddTicks(4115) });
        }
    }
}
