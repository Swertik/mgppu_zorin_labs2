using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace GoalsService.Models;

[Table("points")]
public class Point
{
    [Column("id_category")]
    public int IdCategory { get; set; }

    [Key]
    [Column("id")]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    public int Id { get; set; }

    [Column("name")]
    [MaxLength(255)]
    public string Name { get; set; } = string.Empty;

    [Column("status")]
    public bool Status { get; set; }

    [ForeignKey("IdCategory")]
    public virtual GoalCategory? Category { get; set; }
}
