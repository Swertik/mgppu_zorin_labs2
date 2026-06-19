using GoalsService.Models;
using Microsoft.EntityFrameworkCore;

namespace GoalsService.Data;

public class GoalsDbContext : DbContext
{
    public GoalsDbContext(DbContextOptions<GoalsDbContext> options) : base(options) { }

    public DbSet<Note> Notes { get; set; }
    public DbSet<GoalCategory> Categories { get; set; }
    public DbSet<Point> Points { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
    }
}
