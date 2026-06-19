using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace GuideService.Models;

[Table("guide_places")]
public class GuidePlace
{
    [Key]
    [Column("id")]
    public Guid Id { get; set; }

    [Column("category_id")]
    public int CategoryId { get; set; }

    [Column("title")]
    [MaxLength(255)]
    public string Title { get; set; } = string.Empty;

    [Column("description")]
    public string Description { get; set; } = string.Empty;

    [Column("lat")]
    public double Lat { get; set; }

    [Column("lon")]
    public double Lon { get; set; }

    [Column("attributes", TypeName = "jsonb")]
    public string Attributes { get; set; } = "{}";
}
