using BlogApi.Data;
using BlogApi.Errors;
using BlogApi.Dtos.Users;
using BlogApi.Models;
using Microsoft.EntityFrameworkCore;

namespace BlogApi.Services;

public class UserService : IUserService
{
    private readonly ApplicationDbContext _db;

    public UserService(ApplicationDbContext db)
    {
        _db = db;
    }

    public async Task<IReadOnlyList<UserResponseDto>> GetAllAsync()
    {
        var users = await _db.Users
            .AsNoTracking()
            .OrderBy(user => user.CreatedAt)
            .Select(user => new UserResponseDto(
                user.Id,
                user.Name,
                user.Email,
                user.CreatedAt))
            .ToListAsync();

        return users;
    }

    public async Task<UserResponseDto?> GetByIdAsync(Guid id)
    {
        var user = await _db.Users.FindAsync(id);

        return user is null ? null : ToDto(user);
    }

    public async Task<bool> ExistsAsync(Guid id)
    {
        return await _db.Users.AnyAsync(user => user.Id == id);
    }

    public async Task<UserResponseDto> CreateAsync(CreateUserDto dto)
    {
        var email = dto.Email.Trim().ToLowerInvariant();

        var emailExists = await _db.Users.AnyAsync(user =>
            user.Email.ToLower() == email);

        if (emailExists)
        {
            throw new ConflictException(
                "A user with this email already exists.");
        }

        var user = new User
        {
            Id = Guid.NewGuid(),
            Name = dto.Name,
            Email = email,
            CreatedAt = DateTimeOffset.UtcNow
        };

        _db.Users.Add(user);

        await _db.SaveChangesAsync();

        return ToDto(user);
    }

    public async Task<UserResponseDto?> UpdateAsync(
        Guid id,
        UpdateUserDto dto)
    {
        var user = await _db.Users.FindAsync(id);

        if (user is null)
        {
            return null;
        }

        var email = dto.Email.Trim().ToLowerInvariant();

        var emailExists = await _db.Users.AnyAsync(existingUser =>
            existingUser.Id != id &&
            existingUser.Email.ToLower() == email);

        if (emailExists)
        {
            throw new ConflictException(
                "A user with this email already exists.");
        }

        user.Name = dto.Name;
        user.Email = email;

        await _db.SaveChangesAsync();

        return ToDto(user);
    }

    public async Task<bool> DeleteAsync(Guid id)
    {
        var user = await _db.Users.FindAsync(id);

        if (user is null)
        {
            return false;
        }

        _db.Users.Remove(user);

        await _db.SaveChangesAsync();

        return true;
    }

    private static UserResponseDto ToDto(User user)
    {
        return new UserResponseDto(
            user.Id,
            user.Name,
            user.Email,
            user.CreatedAt
        );
    }
}