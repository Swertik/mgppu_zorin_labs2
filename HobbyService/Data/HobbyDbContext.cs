using HobbyService.Models;
using Microsoft.EntityFrameworkCore;

namespace HobbyService.Data;

public class HobbyDbContext : DbContext
{
    public HobbyDbContext(DbContextOptions<HobbyDbContext> options) : base(options) { }

    public DbSet<HobbyCategory> HobbyCategories { get; set; }
    public DbSet<HobbyEvent> HobbyEvents { get; set; }
    public DbSet<HobbyList> HobbyLists { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
    }
}
