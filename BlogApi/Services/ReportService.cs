using BlogApi.Data;
using BlogApi.Dtos.Reports;
using BlogApi.Errors;
using Microsoft.EntityFrameworkCore;

namespace BlogApi.Services;

public class ReportService : IReportService
{
    private readonly ApplicationDbContext _db;

    public ReportService(ApplicationDbContext db)
    {
        _db = db;
    }

    public async Task<ReportResponseDto> GetReportAsync(
        DateOnly from,
        DateOnly to)
    {
        if (from > to)
        {
            throw new ValidationException(
                "From",
                "The start date must not be after the end date.");
        }

        var startDate = new DateTimeOffset(
            from.ToDateTime(TimeOnly.MinValue),
            TimeSpan.Zero);

        var endDate = new DateTimeOffset(
            to.ToDateTime(TimeOnly.MaxValue),
            TimeSpan.Zero);

        var posts = await _db.Posts
            .AsNoTracking()
            .Where(post => post.PublishedAt >= startDate &&
                           post.PublishedAt <= endDate)
            .Select(post => new
            {
                post.UserId,
                post.PublishedAt,
                post.CategoryId,
                CategoryName = post.Category.Name
            })
            .ToListAsync();

        var dailyPosts = posts
            .GroupBy(post => DateOnly.FromDateTime(
                post.PublishedAt.UtcDateTime))
            .OrderBy(group => group.Key)
            .Select(group => new DailyReportDto(
                group.Key,
                group.Count()))
            .ToList();

        var categoryPosts = posts
            .GroupBy(post => new
            {
                post.CategoryId,
                post.CategoryName
            })
            .Select(group => new CategoryReportDto(
                group.Key.CategoryId,
                group.Key.CategoryName,
                group.Count()))
            .OrderByDescending(category => category.PostCount)
            .ThenBy(category => category.CategoryName)
            .ToList();

        return new ReportResponseDto(
            from,
            to,
            posts.Count,
            posts.Select(post => post.UserId).Distinct().Count(),
            posts.Select(post => post.CategoryId).Distinct().Count(),
            dailyPosts,
            categoryPosts);
    }
    public async Task<DailySummaryDto> GetDailyReportAsync(
    DateOnly date)
    {
        var startDate = new DateTimeOffset(
            date.ToDateTime(TimeOnly.MinValue),
            TimeSpan.Zero);

        var endDate = new DateTimeOffset(
            date.ToDateTime(TimeOnly.MaxValue),
            TimeSpan.Zero);

        var query = _db.Posts
            .AsNoTracking()
            .Where(post =>
                post.PublishedAt >= startDate &&
                post.PublishedAt <= endDate);

        var totalPosts = await query.CountAsync();

        var activeAuthors = await query
            .Select(post => post.UserId)
            .Distinct()
            .CountAsync();

        var topCategories = await query
            .GroupBy(post => new
            {
                post.CategoryId,
                CategoryName = post.Category.Name
            })
            .OrderByDescending(group => group.Count())
            .ThenBy(group => group.Key.CategoryName)
            .Take(3)
            .Select(group => new CategoryReportDto(
                group.Key.CategoryId,
                group.Key.CategoryName,
                group.Count()))
            .ToListAsync();

        return new DailySummaryDto(
            date,
            totalPosts,
            activeAuthors,
            topCategories);
    }
}