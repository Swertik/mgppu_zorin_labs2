using HabitsService.Models;
using Microsoft.EntityFrameworkCore;

namespace HabitsService.Data;

public class HabitsDbContext : DbContext
{
    public HabitsDbContext(DbContextOptions<HabitsDbContext> options) : base(options) { }

    public DbSet<Habit> Habits { get; set; }
    public DbSet<StatusGoal> StatusGoals { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
    }
}
