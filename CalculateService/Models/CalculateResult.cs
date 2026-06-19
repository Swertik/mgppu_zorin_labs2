using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace CalculateService.Models;

[Table("calculate")]
public class CalculateResult
{
    [Key]
    [Column("id")]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    public int Id { get; set; }

    [Column("user_id")]
    public Guid UserId { get; set; }

    [Column("result")]
    public int Result { get; set; }

    [Column("date")]
    public DateTime Date { get; set; }
}
