using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HabitsService.Models;

[Table("status_goals")]
public class StatusGoal
{
    [Key]
    [Column("name_id")]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    public int NameId { get; set; }

    [Column("date")]
    public DateTime Date { get; set; }

    [Column("goal_id")]
    public int GoalId { get; set; }

    [Column("kolichestvo")]
    public int Kolichestvo { get; set; }
}
