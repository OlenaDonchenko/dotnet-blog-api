using BlogApi.Events;
using BlogApi.Data;
using Microsoft.EntityFrameworkCore;
using BlogApi.Services;
using BlogApi.Endpoints;
using BlogApi.Errors;
using Scalar.AspNetCore;


var builder = WebApplication.CreateBuilder(args);

builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("DefaultConnection")));

// Register services as singletons.
// Register application services
// the same instances throughout the application's lifetime.
builder.Services.AddScoped<IUserService, UserService>();
builder.Services.AddScoped<ICategoryService, CategoryService>();
builder.Services.AddScoped<IReportService, ReportService>();
builder.Services.AddScoped<PostAddedLogger>();

builder.Services.AddScoped<IPostService>(services =>
{
    var postService = new PostService(
        services.GetRequiredService<ApplicationDbContext>());

    var logger = services.GetRequiredService<PostAddedLogger>();

    postService.PostAdded += logger.OnPostAdded;

    return postService;
});

builder.Services.AddValidation();

builder.Services.AddProblemDetails();
builder.Services.AddExceptionHandler<GlobalExceptionHandler>();
builder.Services.AddOpenApi();

builder.Services.AddCors(options =>
{
    options.AddPolicy("FrontendPolicy", policy =>
    {
        policy
            .WithOrigins("http://localhost:5173")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    using var scope = app.Services.CreateScope();

    var db = scope.ServiceProvider
        .GetRequiredService<ApplicationDbContext>();
    await db.Database.MigrateAsync();
    await DbSeeder.SeedAsync(db);
}

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.MapScalarApiReference();
}

app.UseExceptionHandler();
app.UseStatusCodePages();

app.UseCors("FrontendPolicy");

app.MapUserEndpoints();
app.MapPostEndpoints();
app.MapCategoryEndpoints();
app.MapReportEndpoints();

app.Run();
