using CalculateService.Models;
using Microsoft.EntityFrameworkCore;

namespace CalculateService.Data;

public class CalculateDbContext : DbContext
{
    public CalculateDbContext(DbContextOptions<CalculateDbContext> options) : base(options) { }

    public DbSet<CalculateResult> CalculateResults { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
    }
}
