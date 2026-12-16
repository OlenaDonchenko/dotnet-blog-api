namespace BlogApi.Events;

public sealed class PostAddedLogger
{
    private readonly ILogger<PostAddedLogger> _logger;

    public PostAddedLogger(ILogger<PostAddedLogger> logger)
    {
        _logger = logger;
    }

    public void OnPostAdded(
        object? sender,
        PostAddedEventArgs e)
    {
        _logger.LogInformation(
            "New post created: {Title}. Post ID: {PostId}",
            e.Post.Title,
            e.Post.Id);
    }
}