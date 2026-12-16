namespace BlogApi.Dtos.Reports;

public record DailySummaryDto(
    DateOnly Date,
    int TotalPosts,
    int ActiveAuthors,
    IReadOnlyList<CategoryReportDto> TopCategories
);