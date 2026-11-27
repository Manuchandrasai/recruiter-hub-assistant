using Microsoft.EntityFrameworkCore;
using RecruiterHubBackend.Data;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

// Add controllers support
builder.Services.AddControllers();

// Configure EF Core to use SQL Server with connection string from appsettings.json
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

// Add Swagger/OpenAPI support
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// Enable HTTPS redirection
app.UseHttpsRedirection();

// Enable routing
app.UseRouting();

// Optional: Use CORS if frontend is on different domain
// app.UseCors(policy => policy.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader());

// Enable authorization middleware if needed
app.UseAuthorization();

// Map controller endpoints
app.MapControllers();

app.Run();
