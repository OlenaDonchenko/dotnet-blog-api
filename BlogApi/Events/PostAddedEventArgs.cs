using BlogApi.Models;

namespace BlogApi.Events;

public sealed class PostAddedEventArgs : EventArgs
{
    public Post Post { get; }

    public PostAddedEventArgs(Post post)
    {
        Post = post;
    }
}