
using System.Collections.Concurrent;
using BlogApi.Dtos.Posts;
using BlogApi.Models;

namespace BlogApi.Services;

public class PostService : IPostService
{
    private readonly ConcurrentDictionary<Guid, Post> _posts = new();
    private readonly IUserService _userService;

    public PostService(IUserService userService)
    {
        _userService = userService;
    }

    public Task<IReadOnlyList<PostResponseDto>> GetAllAsync()
    {
        var posts = _posts.Values
            .OrderByDescending(post => post.PublishedAt)
            .Select(ToDto)
            .ToList();

        return Task.FromResult<IReadOnlyList<PostResponseDto>>(posts);
    }

    public Task<IReadOnlyList<PostResponseDto>> GetByUserAsync(Guid userId)
    {
        var posts = _posts.Values
            .Where(post => post.UserId == userId)
            .OrderByDescending(post => post.PublishedAt)
            .Select(ToDto)
            .ToList();

        return Task.FromResult<IReadOnlyList<PostResponseDto>>(posts);
    }

    public Task<PostResponseDto?> GetByIdAsync(Guid id)
    {
        if (!_posts.TryGetValue(id, out var post))
        {
            return Task.FromResult<PostResponseDto?>(null);
        }

        return Task.FromResult<PostResponseDto?>(ToDto(post));
    }

    public async Task<PostResponseDto?> CreateAsync(CreatePostDto dto)
    {
        var userExists = await _userService.ExistsAsync(dto.UserId!.Value);

        if (!userExists)
        {
            return null;
        }

        var post = new Post
        {
            Id = Guid.NewGuid(),
            UserId = dto.UserId!.Value,
            Title = dto.Title,
            Content = dto.Content,
            PublishedAt = DateTimeOffset.UtcNow
        };

        _posts[post.Id] = post;

        return ToDto(post);
    }

    public Task<PostResponseDto?> UpdateAsync(Guid id, UpdatePostDto dto)
    {
        if (!_posts.TryGetValue(id, out var post))
        {
            return Task.FromResult<PostResponseDto?>(null);
        }

        post.Title = dto.Title;
        post.Content = dto.Content;

        return Task.FromResult<PostResponseDto?>(ToDto(post));
    }

    public Task<bool> DeleteAsync(Guid id)
    {
        return Task.FromResult(_posts.TryRemove(id, out _));
    }

    public Task DeleteByUserAsync(Guid userId)
    {
        var userPosts = _posts.Values
            .Where(post => post.UserId == userId)
            .Select(post => post.Id)
            .ToList();

        foreach (var postId in userPosts)
        {
            _posts.TryRemove(postId, out _);
        }

        return Task.CompletedTask;
    }

    private static PostResponseDto ToDto(Post post)
    {
        return new PostResponseDto(
            post.Id,
            post.UserId,
            post.Title,
            post.Content,
            post.PublishedAt
        );
    }
}
