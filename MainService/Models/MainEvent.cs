using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MainService.Models;

[Table("main_events")]
public class MainEvent
{
    [Key]
    [Column("id")]
    public Guid Id { get; set; }

    [Column("user_id")]
    public Guid UserId { get; set; }

    [Column("date")]
    public DateTime Date { get; set; }

    [Column("time_start")]
    public TimeSpan? TimeStart { get; set; }

    [Column("time_end")]
    public TimeSpan? TimeEnd { get; set; }

    [Column("name")]
    [MaxLength(255)]
    public string Name { get; set; } = string.Empty;

    [Column("description")]
    public string? Description { get; set; }

    [Column("color")]
    [MaxLength(7)]
    public string Color { get; set; } = "#000000";
    
    [Column("source_service")]
    [MaxLength(50)]
    public string SourceService { get; set; } = string.Empty;

    [Column("source_id")]
    public Guid SourceId { get; set; }
}
