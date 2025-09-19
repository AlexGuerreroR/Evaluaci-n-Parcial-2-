
using System.ComponentModel.DataAnnotations;

namespace HotelApi.Models;

public class Habitacion
{
    [Key]
    public int HabitacionId { get; set; }

    [Required]
    public string Numero { get; set; } = default!;

    [Required]
    public string Tipo { get; set; } = default!;

    [Range(0, double.MaxValue)]
    public decimal Precio { get; set; }

    public bool Disponible { get; set; } = true;

    public List<Reserva> Reservas { get; set; } = new();
}
