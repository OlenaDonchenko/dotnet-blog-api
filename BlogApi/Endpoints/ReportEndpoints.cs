using BlogApi.Dtos.Reports;
using BlogApi.Services;
using Microsoft.AspNetCore.Http.HttpResults;

namespace BlogApi.Endpoints;

public static class ReportEndpoints
{
    public static IEndpointRouteBuilder MapReportEndpoints(
        this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/reports")
            .WithTags("Reports");

        group.MapGet("/", GetReportAsync)
            .WithName("GetReport")
            .WithSummary("Get blog statistics for a date range")
            .ProducesValidationProblem();

        group.MapGet("/daily", GetDailyReportAsync)
            .WithName("GetDailyReport")
            .WithSummary("Get daily blog statistics")
            .ProducesValidationProblem();

        return app;
    }

    private static async Task<Ok<DailySummaryDto>>
    GetDailyReportAsync(
        DateOnly date,
        IReportService reportService)
    {
        var report = await reportService
            .GetDailyReportAsync(date);

        return TypedResults.Ok(report);
    }

    private static async Task<Ok<ReportResponseDto>> GetReportAsync(
        DateOnly from,
        DateOnly to,
        IReportService reportService)
    {
        var report = await reportService.GetReportAsync(from, to);

        return TypedResults.Ok(report);
    }
}