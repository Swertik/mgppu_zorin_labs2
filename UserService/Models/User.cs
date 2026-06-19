using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace UserService.Models;

[Table("users")]
public class User
{
    [Key]
    [Column("id")]
    public Guid Id { get; set; }

    [Column("alias")]
    [MaxLength(256)]
    public string Alias { get; set; } = string.Empty;

    [Column("auth_token")]
    [MaxLength(256)]
    public string AuthToken { get; set; } = string.Empty;
}
