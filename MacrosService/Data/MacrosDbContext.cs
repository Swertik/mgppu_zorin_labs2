using MacrosService.Models;
using Microsoft.EntityFrameworkCore;

namespace MacrosService.Data;

public class MacrosDbContext : DbContext
{
    public MacrosDbContext(DbContextOptions<MacrosDbContext> options) : base(options) { }

    public DbSet<Macro> Macros { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
    }
}
