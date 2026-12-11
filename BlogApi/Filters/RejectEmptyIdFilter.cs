namespace BlogApi.Filters;

public class RejectEmptyIdFilter : IEndpointFilter
{
    public async ValueTask<object?> InvokeAsync(
        EndpointFilterInvocationContext context,
        EndpointFilterDelegate next)
    {
        var id = context.HttpContext.Request.RouteValues["id"];

        if (id is string idString &&
            Guid.TryParse(idString, out var guid) &&
            guid == Guid.Empty)
        {
            return TypedResults.ValidationProblem(
                new Dictionary<string, string[]>
                {
                    ["id"] = ["The ID cannot be empty."]
                }
            );
        }

        return await next(context);
    }
}
