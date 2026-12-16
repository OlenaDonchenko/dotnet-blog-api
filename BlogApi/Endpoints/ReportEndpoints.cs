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

        return app;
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