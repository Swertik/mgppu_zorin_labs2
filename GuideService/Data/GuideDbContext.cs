using GuideService.Models;
using Microsoft.EntityFrameworkCore;

namespace GuideService.Data;

public class GuideDbContext : DbContext
{
    public GuideDbContext(DbContextOptions<GuideDbContext> options) : base(options) { }

    public DbSet<GuideCategory> GuideCategories { get; set; }
    public DbSet<GuidePlace> GuidePlaces { get; set; }
    public DbSet<GuideReview> GuideReviews { get; set; }
    public DbSet<GuideFavorite> GuideFavorites { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
        modelBuilder.Entity<GuideFavorite>()
            .HasKey(gf => new { gf.UserId, gf.PlaceId });
    }
}
