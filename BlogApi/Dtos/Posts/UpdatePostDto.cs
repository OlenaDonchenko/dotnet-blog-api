using System.ComponentModel.DataAnnotations;

namespace BlogApi.Dtos.Posts;

public record UpdatePostDto(
    [Required]
    [StringLength(200, MinimumLength = 1)]
    string Title,

    [Required]
    [StringLength(10000, MinimumLength = 1)]
    string Content,

    [Required]
    Guid? CategoryId
);