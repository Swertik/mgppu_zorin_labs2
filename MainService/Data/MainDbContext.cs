using MainService.Models;
using Microsoft.EntityFrameworkCore;

namespace MainService.Data;

public class MainDbContext : DbContext
{
    public MainDbContext(DbContextOptions<MainDbContext> options) : base(options) { }

    public DbSet<MainEvent> MainEvents { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
        // Дополнительные настройки схемы, если нужно
    }
}
