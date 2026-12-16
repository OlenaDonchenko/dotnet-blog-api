using BlogApi.Events;
using BlogApi.Errors;
using BlogApi.Data;
using BlogApi.Dtos.Posts;
using BlogApi.Models;
using Microsoft.EntityFrameworkCore;

namespace BlogApi.Services;

public class PostService : IPostService
{
    private readonly ApplicationDbContext _db;
    public event EventHandler<PostAddedEventArgs>? PostAdded;

    public PostService(ApplicationDbContext db)
    {
        _db = db;
    }

    public async Task<IReadOnlyList<PostResponseDto>> GetAllAsync(
    PostFilterDto? filter = null)
    {
        var query = _db.Posts.AsNoTracking();
        if (!string.IsNullOrWhiteSpace(filter?.Q))
        {
            var search = filter.Q.Trim().ToLowerInvariant();

            query = query.Where(post =>
                post.Title.ToLower().Contains(search) ||
                post.Content.ToLower().Contains(search));
        }

        if (filter?.CategoryId is Guid categoryId)
        {
            query = query.Where(post => post.CategoryId == categoryId);
        }

        if (filter?.From is DateOnly from &&
            filter?.To is DateOnly to &&
            from > to)
        {
            throw new ValidationException(
                "From",
                "The start date must not be after the end date.");
        }

        if (filter?.From is DateOnly fromDate)
        {
            var startDate = new DateTimeOffset(
                fromDate.ToDateTime(TimeOnly.MinValue),
                TimeSpan.Zero);

            query = query.Where(post => post.PublishedAt >= startDate);
        }

        if (filter?.To is DateOnly toDate)
        {
            var endDate = new DateTimeOffset(
                toDate.ToDateTime(TimeOnly.MaxValue),
                TimeSpan.Zero);

            query = query.Where(post => post.PublishedAt <= endDate);
        }

        return await query
            .OrderByDescending(post => post.PublishedAt)
            .Select(post => new PostResponseDto(
                post.Id,
                post.UserId,
                post.Title,
                post.Content,
                post.PublishedAt,
                post.CategoryId,
                post.Category.Name))
            .ToListAsync();
    }

    public async Task<IReadOnlyList<PostResponseDto>> GetByUserAsync(
        Guid userId)
    {
        return await _db.Posts
            .AsNoTracking()
            .Where(post => post.UserId == userId)
            .OrderByDescending(post => post.PublishedAt)
            .Select(post => new PostResponseDto(
                post.Id,
                post.UserId,
                post.Title,
                post.Content,
                post.PublishedAt,
                post.CategoryId,
                post.Category.Name))
            .ToListAsync();
    }

    public async Task<PostResponseDto?> GetByIdAsync(Guid id)
    {
        var post = await _db.Posts
            .AsNoTracking()
            .Include(post => post.Category)
            .FirstOrDefaultAsync(post => post.Id == id);

        return post is null ? null : ToDto(post);
    }

    public async Task<PostResponseDto> CreateAsync(CreatePostDto dto)
    {
        if (dto.UserId is null || dto.UserId == Guid.Empty)
        {
            throw new ValidationException(
                "UserId",
                "A valid user ID is required.");
        }

        if (dto.CategoryId is null || dto.CategoryId == Guid.Empty)
        {
            throw new ValidationException(
                "CategoryId",
                "A valid category ID is required.");
        }

        var userExists = await _db.Users
            .AnyAsync(user => user.Id == dto.UserId.Value);

        if (!userExists)
        {
            throw new ValidationException(
                "UserId",
                "User with the specified ID does not exist.");
        }

        var category = await _db.Categories
            .FindAsync(dto.CategoryId.Value);

        if (category is null)
        {
            throw new ValidationException(
                "CategoryId",
                "Category with the specified ID does not exist.");
        }

        var post = new Post
        {
            Id = Guid.NewGuid(),
            UserId = dto.UserId.Value,
            CategoryId = category.Id,
            Category = category,
            Title = dto.Title,
            Content = dto.Content,
            PublishedAt = DateTimeOffset.UtcNow
        };

        _db.Posts.Add(post);

        await _db.SaveChangesAsync();
        PostAdded?.Invoke(this, new PostAddedEventArgs(post));

        return ToDto(post);
    }
    public async Task<PostResponseDto?> UpdateAsync(
    Guid id,
    UpdatePostDto dto)
    {
        var post = await _db.Posts.FindAsync(id);

        if (post is null)
        {
            return null;
        }

        if (dto.CategoryId is null || dto.CategoryId == Guid.Empty)
        {
            throw new ValidationException(
                "CategoryId",
                "A valid category ID is required.");
        }

        var category = await _db.Categories
            .FindAsync(dto.CategoryId.Value);

        if (category is null)
        {
            throw new ValidationException(
                "CategoryId",
                "Category with the specified ID does not exist.");
        }

        post.Title = dto.Title;
        post.Content = dto.Content;
        post.CategoryId = category.Id;
        post.Category = category;

        await _db.SaveChangesAsync();

        return ToDto(post);
    }

    public async Task<bool> DeleteAsync(Guid id)
    {
        var post = await _db.Posts.FindAsync(id);

        if (post is null)
        {
            return false;
        }

        _db.Posts.Remove(post);

        await _db.SaveChangesAsync();

        return true;
    }

    public async Task DeleteByUserAsync(Guid userId)
    {
        var posts = await _db.Posts
            .Where(post => post.UserId == userId)
            .ToListAsync();

        _db.Posts.RemoveRange(posts);

        await _db.SaveChangesAsync();
    }

    private static PostResponseDto ToDto(Post post)
    {
        return new PostResponseDto(
            post.Id,
            post.UserId,
            post.Title,
            post.Content,
            post.PublishedAt,
            post.CategoryId,
            post.Category.Name
        );
    }
}