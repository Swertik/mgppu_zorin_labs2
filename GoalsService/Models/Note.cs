using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace GoalsService.Models;

[Table("notes")]
public class Note
{
    [Key]
    [Column("id_pin")]
    public Guid IdPin { get; set; }

    [Column("user_id")]
    public Guid UserId { get; set; }

    [Column("name")]
    [MaxLength(255)]
    public string Name { get; set; } = string.Empty;

    [Column("description")]
    [MaxLength(255)]
    public string Description { get; set; } = string.Empty;

    public virtual ICollection<GoalCategory> Categories { get; set; } = new List<GoalCategory>();
}
