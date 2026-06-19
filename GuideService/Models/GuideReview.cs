using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace GuideService.Models;

[Table("guide_reviews")]
public class GuideReview
{
    [Key]
    [Column("id")]
    public Guid Id { get; set; }

    [Column("place_id")]
    public Guid PlaceId { get; set; }

    [Column("user_id")]
    public Guid UserId { get; set; }

    [Column("rating")]
    public short Rating { get; set; }

    [Column("text")]
    public string Text { get; set; } = string.Empty;

    [Column("created_at")]
    public DateTimeOffset CreatedAt { get; set; }
}
