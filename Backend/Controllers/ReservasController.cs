
using HotelApi.Data;
using HotelApi.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace HotelApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ReservasController : ControllerBase
{
    private readonly HotelContext _ctx;
    public ReservasController(HotelContext ctx) => _ctx = ctx;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Reserva>>> GetAll() =>
        await _ctx.Reservas
            .Include(r => r.Habitacion)
            .Include(r => r.Huesped)
            .AsNoTracking().ToListAsync();

    [HttpGet("{id:int}")]
    public async Task<ActionResult<Reserva>> Get(int id)
    {
        var found = await _ctx.Reservas
            .Include(r => r.Habitacion)
            .Include(r => r.Huesped)
            .FirstOrDefaultAsync(r => r.ReservaId == id);
        return found is null ? NotFound() : Ok(found);
    }

    [HttpPost]
    public async Task<ActionResult<Reserva>> Create(Reserva r)
    {
        if (r.CheckOut <= r.CheckIn) return BadRequest("Fechas inválidas");
        var existsHab = await _ctx.Habitaciones.AnyAsync(h => h.HabitacionId == r.HabitacionId);
        var existsHues = await _ctx.Huespedes.AnyAsync(g => g.HuespedId == r.HuespedId);
        if (!existsHab || !existsHues) return BadRequest("Habitación u huésped inexistente");

        var overlap = await _ctx.Reservas.AnyAsync(x =>
            x.HabitacionId == r.HabitacionId &&
            x.Estado != "cancelada" &&
            x.CheckIn < r.CheckOut && r.CheckIn < x.CheckOut
        );
        if (overlap) return Conflict("La habitación no está disponible en ese rango");

        _ctx.Reservas.Add(r);
        await _ctx.SaveChangesAsync();
        return CreatedAtAction(nameof(Get), new { id = r.ReservaId }, r);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, Reserva r)
    {
        if (id != r.ReservaId) return BadRequest();
        if (r.CheckOut <= r.CheckIn) return BadRequest("Fechas inválidas");

        var overlap = await _ctx.Reservas.AnyAsync(x =>
            x.ReservaId != r.ReservaId &&
            x.HabitacionId == r.HabitacionId &&
            x.Estado != "cancelada" &&
            x.CheckIn < r.CheckOut && r.CheckIn < x.CheckOut
        );
        if (overlap) return Conflict("La habitación no está disponible en ese rango");

        _ctx.Entry(r).State = EntityState.Modified;
        await _ctx.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var found = await _ctx.Reservas.FindAsync(id);
        if (found is null) return NotFound();
        _ctx.Reservas.Remove(found);
        await _ctx.SaveChangesAsync();
        return NoContent();
    }
}
