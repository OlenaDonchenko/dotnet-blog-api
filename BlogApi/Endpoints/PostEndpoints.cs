using BlogApi.Filters;
using BlogApi.Dtos.Posts;
using BlogApi.Services;
using Microsoft.AspNetCore.Http.HttpResults;

namespace BlogApi.Endpoints;

public static class PostEndpoints
{
    public static IEndpointRouteBuilder MapPostEndpoints(
        this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/posts")
        .WithTags("Posts")
        .AddEndpointFilter<RejectEmptyIdFilter>();

        group.MapGet("/", GetAllAsync)
            .WithName("GetAllPosts")
            .WithSummary("List all posts");

        group.MapGet("/{id:guid}", GetByIdAsync)
            .WithName("GetPostById")
            .WithSummary("Get a post by ID")
            .ProducesValidationProblem();

        group.MapPost("/", CreateAsync)
            .WithName("CreatePost")
            .WithSummary("Create a new post");

        group.MapPut("/{id:guid}", UpdateAsync)
            .WithName("UpdatePost")
            .WithSummary("Update an existing post")
            .ProducesValidationProblem();

        group.MapDelete("/{id:guid}", DeleteAsync)
            .WithName("DeletePost")
            .WithSummary("Delete a post")
            .ProducesValidationProblem()
            .Produces(StatusCodes.Status404NotFound)
            .Produces(StatusCodes.Status204NoContent);

        return app;
    }

    private static async Task<Ok<IReadOnlyList<PostResponseDto>>> GetAllAsync(
        IPostService postService)
    {
        var posts = await postService.GetAllAsync();

        return TypedResults.Ok(posts);
    }

    private static async Task<Results<Ok<PostResponseDto>, NotFound>> GetByIdAsync(
        Guid id,
        IPostService postService)
    {
        var post = await postService.GetByIdAsync(id);

        if (post is null)
        {
            return TypedResults.NotFound();
        }

        return TypedResults.Ok(post);
    }


    private static async Task<Results<Created<PostResponseDto>, ValidationProblem>> CreateAsync(
        CreatePostDto dto,
        IPostService postService)
    {
        var post = await postService.CreateAsync(dto);

        if (post is null)
        {
            return TypedResults.ValidationProblem(
                new Dictionary<string, string[]>
                {
                    ["UserId"] = ["User with the specified ID does not exist."]
                }
            );
        }

        return TypedResults.Created($"/posts/{post.Id}", post);
    }



    private static async Task<Results<Ok<PostResponseDto>, NotFound>> UpdateAsync(
        Guid id,
        UpdatePostDto dto,
        IPostService postService)
    {
        var post = await postService.UpdateAsync(id, dto);

        if (post is null)
        {
            return TypedResults.NotFound();
        }

        return TypedResults.Ok(post);
    }

    private static async Task<Results<NoContent, NotFound>> DeleteAsync(
        Guid id,
        IPostService postService)
    {
        var deleted = await postService.DeleteAsync(id);

        if (!deleted)
        {
            return TypedResults.NotFound();
        }

        return TypedResults.NoContent();
    }
}
