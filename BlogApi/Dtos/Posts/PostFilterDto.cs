namespace BlogApi.Dtos.Posts;

public class PostFilterDto
{
    public string? Q { get; init; }
    public Guid? CategoryId { get; init; }

    public DateOnly? From { get; init; }

    public DateOnly? To { get; init; }
}