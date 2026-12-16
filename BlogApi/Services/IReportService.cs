using BlogApi.Dtos.Reports;

namespace BlogApi.Services;

public interface IReportService
{
    Task<ReportResponseDto> GetReportAsync(
        DateOnly from,
        DateOnly to
    );

    Task<DailySummaryDto> GetDailyReportAsync(
        DateOnly date
    );
}