using BlogApi.Filters;
using BlogApi.Dtos.Users;
using BlogApi.Dtos.Posts;
using BlogApi.Services;
using Microsoft.AspNetCore.Http.HttpResults;

namespace BlogApi.Endpoints;

public static class UserEndpoints
{
    public static IEndpointRouteBuilder MapUserEndpoints(
        this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/users")
        .WithTags("Users")
        .AddEndpointFilter<RejectEmptyIdFilter>();

        group.MapGet("/", GetAllAsync)
    .WithName("GetAllUsers")
    .WithSummary("List all users");

        group.MapGet("/{id:guid}", GetByIdAsync)
            .WithName("GetUserById")
            .WithSummary("Get a user by ID")
            .ProducesValidationProblem()
            .Produces(StatusCodes.Status404NotFound);

        group.MapGet("/{id:guid}/posts", GetUserPostsAsync)
            .WithName("GetUserPosts")
            .WithSummary("Get all posts by a user")
            .ProducesValidationProblem()
            .Produces(StatusCodes.Status404NotFound);


        group.MapPost("/", CreateAsync)
            .WithName("CreateUser")
            .WithSummary("Create a new user")
            .ProducesValidationProblem()
            .ProducesProblem(StatusCodes.Status409Conflict);

        group.MapPut("/{id:guid}", UpdateAsync)
            .WithName("UpdateUser")
            .WithSummary("Update an existing user")
            .ProducesValidationProblem()
            .ProducesProblem(StatusCodes.Status409Conflict)
            .Produces(StatusCodes.Status404NotFound);

        group.MapDelete("/{id:guid}", DeleteAsync)
            .WithName("DeleteUser")
            .WithSummary("Delete a user and their posts")
            .ProducesValidationProblem()
            .Produces(StatusCodes.Status404NotFound)
            .Produces(StatusCodes.Status204NoContent);

        return app;
    }

    private static async Task<Ok<IReadOnlyList<UserResponseDto>>> GetAllAsync(
        IUserService userService)
    {
        var users = await userService.GetAllAsync();

        return TypedResults.Ok(users);
    }

    private static async Task<Results<Ok<UserResponseDto>, NotFound>> GetByIdAsync(
        Guid id,
        IUserService userService)
    {
        var user = await userService.GetByIdAsync(id);

        if (user is null)
        {
            return TypedResults.NotFound();
        }

        return TypedResults.Ok(user);
    }

    private static async Task<Results<Ok<IReadOnlyList<PostResponseDto>>, NotFound>>
        GetUserPostsAsync(
            Guid id,
            IUserService userService,
            IPostService postService)
    {
        var exists = await userService.ExistsAsync(id);

        if (!exists)
        {
            return TypedResults.NotFound();
        }

        var posts = await postService.GetByUserAsync(id);

        return TypedResults.Ok(posts);
    }

    private static async Task<Created<UserResponseDto>> CreateAsync(
        CreateUserDto dto,
        IUserService userService)
    {
        var user = await userService.CreateAsync(dto);

        return TypedResults.Created($"/users/{user.Id}", user);
    }

    private static async Task<Results<Ok<UserResponseDto>, NotFound>> UpdateAsync(
        Guid id,
        UpdateUserDto dto,
        IUserService userService)
    {
        var user = await userService.UpdateAsync(id, dto);

        if (user is null)
        {
            return TypedResults.NotFound();
        }

        return TypedResults.Ok(user);
    }

    private static async Task<Results<NoContent, NotFound>> DeleteAsync(
        Guid id,
        IUserService userService,
        IPostService postService)
    {
        var exists = await userService.ExistsAsync(id);

        if (!exists)
        {
            return TypedResults.NotFound();
        }

        await postService.DeleteByUserAsync(id);

        await userService.DeleteAsync(id);

        return TypedResults.NoContent();
    }
}
