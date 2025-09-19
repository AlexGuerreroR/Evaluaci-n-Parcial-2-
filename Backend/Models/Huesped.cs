
using System.ComponentModel.DataAnnotations;

namespace HotelApi.Models;

public class Huesped
{
    [Key]
    public int HuespedId { get; set; }

    [Required]
    public string Nombre { get; set; } = default!;

    [Required]
    public string Apellido { get; set; } = default!;

    [EmailAddress]
    public string? Email { get; set; }

    public string? Telefono { get; set; }

    public List<Reserva> Reservas { get; set; } = new();
}
