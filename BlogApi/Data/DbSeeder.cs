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

        if (await db.Posts.AnyAsync())
        {
            return;
        }

        var users = await db.Users
            .OrderBy(u => u.Name)
            .ToListAsync();

        var categories = await db.Categories
            .ToDictionaryAsync(c => c.Name, c => c.Id);

        var seedPosts = new[]
        {
            (
                Title: "Getting Started with ASP.NET Core",
                Content: "Learn how to build a modern Web API with C# and .NET.",
                Category: "Technology"
            ),
            (
                Title: "Modern Web Design Trends",
                Content: "Explore modern UI and UX design ideas for digital products.",
                Category: "Design"
            ),
            (
                Title: "Artificial Intelligence in Everyday Life",
                Content: "Discover how AI can improve productivity and learning.",
                Category: "Artificial Intelligence"
            ),
            (
                Title: "Exploring Beautiful European Cities",
                Content: "Discover inspiring destinations and new travel experiences.",
                Category: "Travel"
            ),
            (
                Title: "Building Healthy Daily Habits",
                Content: "Small daily changes can improve your lifestyle and well-being.",
                Category: "Lifestyle"
            ),
            (
                Title: "Learning Software Engineering",
                Content: "Practical tips for developing programming skills.",
                Category: "Education"
            ),
            (
                Title: "The Future of Artificial Intelligence",
                Content: "Explore how AI is transforming technology and the workplace.",
                Category: "Artificial Intelligence"
            ),
            (
                Title: "Creating Better User Experiences",
                Content: "Discover the principles behind intuitive and accessible interfaces.",
                Category: "Design"
            ),
            (
                Title: "Understanding Modern Web Development",
                Content: "Learn how frontend and backend technologies work together.",
                Category: "Technology"
            ),
            (
                Title: "How to Stay Productive While Learning",
                Content: "Organize your time and build an effective learning routine.",
                Category: "Education"
            )
        };

        var now = DateTimeOffset.UtcNow;

        for (var i = 0; i < seedPosts.Length; i++)
        {
            var seed = seedPosts[i];

            if (!categories.TryGetValue(
                seed.Category, out var categoryId))
            {
                continue;
            }

            db.Posts.Add(new Post
            {
                Id = Guid.NewGuid(),
                UserId = users[i % users.Count].Id,
                CategoryId = categoryId,
                Title = seed.Title,
                Content = seed.Content,
                PublishedAt = now.AddDays(-i)
            });
        }

        await db.SaveChangesAsync();
    }
}