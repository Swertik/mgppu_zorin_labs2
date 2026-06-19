using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace FinanceService.Models;

[Table("categories")]
public class Category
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

    [Column("icon_name")]
    [MaxLength(50)]
    public string IconName { get; set; } = string.Empty;

    [Column("is_income")]
    public bool IsIncome { get; set; }

    [Column("planned_amount")]
    public int PlannedAmount { get; set; }
}
