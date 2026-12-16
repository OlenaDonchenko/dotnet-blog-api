using BlogApi.Dtos.Categories;
using BlogApi.Services;
using Microsoft.AspNetCore.Http.HttpResults;

namespace BlogApi.Endpoints;

public static class CategoryEndpoints
{
    public static IEndpointRouteBuilder MapCategoryEndpoints(
        this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/categories")
            .WithTags("Categories");

        group.MapGet("/", GetAllAsync)
            .WithName("GetAllCategories")
            .WithSummary("List all categories");

        return app;
    }

    private static async Task<Ok<IReadOnlyList<CategoryResponseDto>>> GetAllAsync(
        ICategoryService categoryService)
    {
        var categories = await categoryService.GetAllAsync();

        return TypedResults.Ok(categories);
    }
}