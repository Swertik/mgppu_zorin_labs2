using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HabitsService.Models;

[Table("habits")]
public class Habit
{
    [Key]
    [Column("id")]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    public int Id { get; set; }

    [Column("user_id")]
    public Guid UserId { get; set; }

    [Column("name")]
    [MaxLength(100)]
    public string Name { get; set; } = string.Empty;

    [Column("opisanie")]
    [MaxLength(255)]
    public string Opisanie { get; set; } = string.Empty;

    [Column("status")]
    public bool Status { get; set; }

    [Column("goal")]
    public int Goal { get; set; }

    [Column("dni_nedeli")]
    [MaxLength(50)]
    public string DniNedeli { get; set; } = string.Empty;
}
