using BlogApi.Errors;
using System.Collections.Concurrent;
using BlogApi.Dtos.Users;
using BlogApi.Models;

namespace BlogApi.Services;

public class UserService : IUserService
{
    private readonly ConcurrentDictionary<Guid, User> _users = new();

    public Task<IReadOnlyList<UserResponseDto>> GetAllAsync()
    {
        var users = _users.Values
            .OrderBy(user => user.CreatedAt)
            .Select(ToDto)
            .ToList();

        return Task.FromResult<IReadOnlyList<UserResponseDto>>(users);
    }

    public Task<UserResponseDto?> GetByIdAsync(Guid id)
    {
        if (!_users.TryGetValue(id, out var user))
        {
            return Task.FromResult<UserResponseDto?>(null);
        }

        return Task.FromResult<UserResponseDto?>(ToDto(user));
    }

    public Task<bool> ExistsAsync(Guid id)
    {
        return Task.FromResult(_users.ContainsKey(id));
    }

    public Task<UserResponseDto> CreateAsync(CreateUserDto dto)
    {
        var emailExists = _users.Values.Any(user =>
            string.Equals(user.Email, dto.Email, StringComparison.OrdinalIgnoreCase));

        if (emailExists)
        {
            throw new ConflictException("A user with this email already exists.");
        }

        var user = new User
        {
            Id = Guid.NewGuid(),
            Name = dto.Name,
            Email = dto.Email,
            CreatedAt = DateTimeOffset.UtcNow
        };

        _users[user.Id] = user;

        return Task.FromResult(ToDto(user));
    }

    public Task<UserResponseDto?> UpdateAsync(Guid id, UpdateUserDto dto)
    {
        if (!_users.TryGetValue(id, out var user))
        {
            return Task.FromResult<UserResponseDto?>(null);
        }

        var emailExists = _users.Values.Any(existingUser =>
            existingUser.Id != id &&
            string.Equals(existingUser.Email, dto.Email, StringComparison.OrdinalIgnoreCase));

        if (emailExists)
        {
            throw new ConflictException("A user with this email already exists.");
        }

        user.Name = dto.Name;
        user.Email = dto.Email;

        return Task.FromResult<UserResponseDto?>(ToDto(user));
    }

    public Task<bool> DeleteAsync(Guid id)
    {
        return Task.FromResult(_users.TryRemove(id, out _));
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
