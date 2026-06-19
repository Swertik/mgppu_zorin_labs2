using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MacrosService.Models;

[Table("macros")]
public class Macro
{
    [Key]
    [Column("id")]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    public int Id { get; set; }

    [Column("user_id")]
    public Guid UserId { get; set; }

    [Column("k")]
    public int K { get; set; }

    [Column("b")]
    public int B { get; set; }

    [Column("zh")]
    public int Zh { get; set; }

    [Column("u")]
    public int U { get; set; }

    [Column("date")]
    public DateTime Date { get; set; }

    [Column("opisanie")]
    [MaxLength(255)]
    public string Opisanie { get; set; } = string.Empty;

    [Column("name")]
    [MaxLength(100)]
    public string Name { get; set; } = string.Empty;
}
