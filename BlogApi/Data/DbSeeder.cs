using BlogApi.Models;
using Microsoft.EntityFrameworkCore;

namespace BlogApi.Data;

public static class DbSeeder
{
    public static async Task SeedAsync(ApplicationDbContext db)
    {
        if (!await db.Categories.AnyAsync())
        {
            db.Categories.AddRange(
                new Category { Name = "Technology" },
                new Category { Name = "Design" },
                new Category { Name = "Travel" },
                new Category { Name = "Lifestyle" },
                new Category { Name = "Education" },
                new Category { Name = "Artificial Intelligence" }
            );

            await db.SaveChangesAsync();
        }
        if (!await db.Users.AnyAsync())
        {
            db.Users.AddRange(
                new User
                {
                    Name = "Olena",
                    Email = "olena@example.com"
                },
                new User
                {
                    Name = "Anna",
                    Email = "anna@example.com"
                },
                new User
                {
                    Name = "Daniel",
                    Email = "daniel@example.com"
                }
            );

            await db.SaveChangesAsync();
        }
        if (!await db.Posts.AnyAsync())
        {
            var user = await db.Users
                .FirstAsync(u => u.Email == "olena@example.com");

            var technology = await db.Categories
                .FirstAsync(c => c.Name == "Technology");

            var design = await db.Categories
                .FirstAsync(c => c.Name == "Design");

            var ai = await db.Categories
                .FirstAsync(c => c.Name == "Artificial Intelligence");

            db.Posts.AddRange(
                new Post
                {
                    UserId = user.Id,
                    CategoryId = technology.Id,
                    Title = "Getting Started with .NET",
                    Content = "My first experience with ASP.NET Core and C#.",
                    PublishedAt = DateTimeOffset.UtcNow.AddDays(-2)
                },
                new Post
                {
                    UserId = user.Id,
                    CategoryId = design.Id,
                    Title = "Modern Web Design",
                    Content = "Exploring modern UI and UX design.",
                    PublishedAt = DateTimeOffset.UtcNow.AddDays(-1)
                },
                new Post
                {
                    UserId = user.Id,
                    CategoryId = ai.Id,
                    Title = "Artificial Intelligence in Everyday Life",
                    Content = "How AI can improve our daily work and learning.",
                    PublishedAt = DateTimeOffset.UtcNow
                }
            );

            await db.SaveChangesAsync();
        }
        if (!await db.Posts.AnyAsync())
        {
            var olena = await db.Users
                .FirstAsync(u => u.Email == "olena@example.com");

            var anna = await db.Users
                .FirstAsync(u => u.Email == "anna@example.com");

            var daniel = await db.Users
                .FirstAsync(u => u.Email == "daniel@example.com");

            var technology = await db.Categories
                .FirstAsync(c => c.Name == "Technology");

            var design = await db.Categories
                .FirstAsync(c => c.Name == "Design");

            var ai = await db.Categories
                .FirstAsync(c => c.Name == "Artificial Intelligence");

            db.Posts.AddRange(
                new Post
                {
                    Title = "Getting Started with ASP.NET Core",
                    Content = "Learn how to build a modern Web API.",
                    UserId = olena.Id,
                    CategoryId = technology.Id,
                    PublishedAt = DateTimeOffset.UtcNow.AddDays(-2)
                },
                new Post
                {
                    Title = "Modern Web Design Trends",
                    Content = "Explore modern UI and UX design ideas.",
                    UserId = anna.Id,
                    CategoryId = design.Id,
                    PublishedAt = DateTimeOffset.UtcNow.AddDays(-1)
                },
                new Post
                {
                    Title = "Artificial Intelligence in Everyday Life",
                    Content = "Discover how AI can improve productivity.",
                    UserId = daniel.Id,
                    CategoryId = ai.Id,
                    PublishedAt = DateTimeOffset.UtcNow
                }
            );

            await db.SaveChangesAsync();
        }
    }
}