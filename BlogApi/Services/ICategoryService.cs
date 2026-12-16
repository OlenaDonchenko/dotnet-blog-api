using BlogApi.Dtos.Categories;

namespace BlogApi.Services;

public interface ICategoryService
{
    Task<IReadOnlyList<CategoryResponseDto>> GetAllAsync();
}