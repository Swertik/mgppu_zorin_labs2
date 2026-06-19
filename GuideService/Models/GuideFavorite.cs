using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace GuideService.Models;

[Table("guide_favorites")]
public class GuideFavorite
{
    [Key, Column("user_id", Order = 0)]
    public Guid UserId { get; set; }

    [Key, Column("place_id", Order = 1)]
    public Guid PlaceId { get; set; }

    [Column("added_at")]
    public DateTimeOffset AddedAt { get; set; }
}
