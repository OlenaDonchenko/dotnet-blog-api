namespace BlogApi.Dtos.Reports;

public record DailyReportDto(
    DateOnly Date,
    int PostCount);