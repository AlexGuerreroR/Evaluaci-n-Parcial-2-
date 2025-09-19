
using HotelApi.Data;
using HotelApi.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;


namespace HotelApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class HabitacionesController : ControllerBase
{
    private readonly HotelContext _ctx;
    public HabitacionesController(HotelContext ctx) => _ctx = ctx;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Habitacion>>> GetAll() =>
        await _ctx.Habitaciones.AsNoTracking().ToListAsync();

    [HttpGet("{id:int}")]
    public async Task<ActionResult<Habitacion>> Get(int id)
    {
        var found = await _ctx.Habitaciones.FindAsync(id);
        return found is null ? NotFound() : Ok(found);
    }

    [HttpPost]
    public async Task<ActionResult<Habitacion>> Create(Habitacion h)
    {
        _ctx.Habitaciones.Add(h);
        await _ctx.SaveChangesAsync();
        return CreatedAtAction(nameof(Get), new { id = h.HabitacionId }, h);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, Habitacion h)
    {
        if (id != h.HabitacionId) return BadRequest();
        _ctx.Entry(h).State = EntityState.Modified;
        await _ctx.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var found = await _ctx.Habitaciones.FindAsync(id);
        if (found is null) return NotFound();
        _ctx.Habitaciones.Remove(found);
        await _ctx.SaveChangesAsync();
        return NoContent();
    }

   
    [HttpGet("disponibles")]
    public async Task<ActionResult<IEnumerable<Habitacion>>> Disponibles([FromQuery] DateTime desde, [FromQuery] DateTime hasta)
    {
        if (hasta <= desde) return BadRequest("Rango inválido");
        var overlap = await _ctx.Reservas
            .Where(r => r.Estado != "cancelada" && r.CheckIn < hasta && desde < r.CheckOut)
            .Select(r => r.HabitacionId)
            .ToListAsync();

        var disponibles = await _ctx.Habitaciones
            .Where(h => !overlap.Contains(h.HabitacionId))
            .AsNoTracking()
            .ToListAsync();

        return Ok(disponibles);
    }
}
