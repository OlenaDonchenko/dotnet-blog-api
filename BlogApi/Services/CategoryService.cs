using BlogApi.Data;
using BlogApi.Dtos.Categories;
using Microsoft.EntityFrameworkCore;

namespace BlogApi.Services;

public class CategoryService : ICategoryService
{
    private readonly ApplicationDbContext _db;

    public CategoryService(ApplicationDbContext db)
    {
        _db = db;
    }

    public async Task<IReadOnlyList<CategoryResponseDto>> GetAllAsync()
    {
        return await _db.Categories
            .AsNoTracking()
            .OrderBy(category => category.Name)
            .Select(category => new CategoryResponseDto(
                category.Id,
                category.Name))
            .ToListAsync();
    }
}