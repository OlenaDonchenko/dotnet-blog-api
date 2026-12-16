namespace BlogApi.Dtos.Reports;

public record CategoryReportDto(
    Guid CategoryId,
    string CategoryName,
    int PostCount);