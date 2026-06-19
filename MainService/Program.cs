using Microsoft.EntityFrameworkCore;
using MainService.Data;
using MassTransit;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// RabbitMQ MassTransit
builder.Services.AddMassTransit(x =>
{    x.AddConsumer<MainService.Consumers.CalendarEventCreatedConsumer>();    x.UsingRabbitMq((context, cfg) =>
    {
        cfg.Host(builder.Configuration["RabbitMq:Host"] ?? "localhost", "/", h =>
        {
            h.Username(builder.Configuration["RabbitMq:Username"] ?? "guest");
            h.Password(builder.Configuration["RabbitMq:Password"] ?? "guest");
        });        cfg.ConfigureEndpoints(context);    });
});
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();

// Database context
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection") ?? "Host=postgres;Port=5432;Database=mainservice_db;Username=postgres;Password=rootpassword";
builder.Services.AddDbContext<MainDbContext>(options =>
    options.UseNpgsql(connectionString));

var app = builder.Build();

// Auto-migrate database on startup
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<MainDbContext>();
    db.Database.EnsureCreated();
}

app.UseHttpsRedirection();
app.UseAuthorization();
app.MapControllers();

app.Run();


