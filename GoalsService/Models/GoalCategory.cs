using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace GoalsService.Models;

[Table("category")]
public class GoalCategory
{
    [Column("id_pin")]
    public Guid IdPin { get; set; }

    [Key]
    [Column("category_id")]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    public int CategoryId { get; set; }

    [Column("name")]
    [MaxLength(100)]
    public string Name { get; set; } = string.Empty;

    [Column("status")]
    public bool Status { get; set; }

    [Column("parent_id")]
    public int? ParentId { get; set; }

    [ForeignKey("IdPin")]
    public virtual Note? Note { get; set; }

    [ForeignKey("ParentId")]
    public virtual GoalCategory? ParentCategory { get; set; }

    public virtual ICollection<GoalCategory> SubCategories { get; set; } = new List<GoalCategory>();
    public virtual ICollection<Point> Points { get; set; } = new List<Point>();
}
