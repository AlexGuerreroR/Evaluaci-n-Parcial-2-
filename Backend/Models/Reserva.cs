
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HotelApi.Models;

public class Reserva
{
    [Key]
    public int ReservaId { get; set; }

    [Required]
    public int HabitacionId { get; set; }

    [Required]
    public int HuespedId { get; set; }

    [Required]
    public DateTime CheckIn { get; set; }

    [Required]
    public DateTime CheckOut { get; set; }

    public string Estado { get; set; } = "pendiente"; // pendiente | confirmada | cancelada

    public Habitacion? Habitacion { get; set; }
    public Huesped? Huesped { get; set; }
}
