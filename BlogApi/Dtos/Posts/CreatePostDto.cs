using System.ComponentModel.DataAnnotations;

namespace BlogApi.Dtos.Posts;

public record CreatePostDto(
    [Required]
    Guid? UserId,

    [Required]
    [StringLength(200, MinimumLength = 1)]
    string Title,

    [Required]
    [StringLength(10000, MinimumLength = 1)]
    string Content,

    [Required]
    Guid? CategoryId
);