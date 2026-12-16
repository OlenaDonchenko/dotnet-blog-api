namespace BlogApi.Dtos.Reports;

public record ReportResponseDto(
    DateOnly From,
    DateOnly To,
    int TotalPosts,
    int ActiveAuthors,
    int CategoriesUsed,
    IReadOnlyList<DailyReportDto> DailyPosts,
    IReadOnlyList<CategoryReportDto> CategoryPosts);