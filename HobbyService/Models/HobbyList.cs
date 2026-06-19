using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HobbyService.Models;

[Table("hobby_lists")]
public class HobbyList
{
    [Key]
    [Column("id")]
    public Guid Id { get; set; }

    [Column("event_id")]
    public int EventId { get; set; }

    [Column("list_name")]
    [MaxLength(100)]
    public string ListName { get; set; } = string.Empty;

    [Column("list_status")]
    public bool ListStatus { get; set; }

    [Column("payment_status")]
    public bool PaymentStatus { get; set; }

    [Column("money")]
    public int Money { get; set; }
}
