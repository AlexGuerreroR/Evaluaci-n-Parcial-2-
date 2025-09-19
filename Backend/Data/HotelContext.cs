
using HotelApi.Models;
using Microsoft.EntityFrameworkCore;

namespace HotelApi.Data;

public class HotelContext : DbContext
{
    public HotelContext(DbContextOptions<HotelContext> options) : base(options) { }

    public DbSet<Habitacion> Habitaciones => Set<Habitacion>();
    public DbSet<Huesped> Huespedes => Set<Huesped>();
    public DbSet<Reserva> Reservas => Set<Reserva>();

    protected override void OnModelCreating(ModelBuilder mb)
    {
        mb.Entity<Habitacion>(e =>
        {
            e.HasKey(x => x.HabitacionId);
            e.Property(x => x.Numero).IsRequired();
            e.Property(x => x.Tipo).HasMaxLength(100).IsRequired();
            e.Property(x => x.Precio).HasPrecision(10,2);
            e.Property(x => x.Disponible).HasDefaultValue(true);
        });

        mb.Entity<Huesped>(e =>
        {
            e.HasKey(x => x.HuespedId);
            e.Property(x => x.Nombre).HasMaxLength(100).IsRequired();
            e.Property(x => x.Apellido).HasMaxLength(100).IsRequired();
            e.Property(x => x.Email).HasMaxLength(200);
            e.Property(x => x.Telefono).HasMaxLength(50);
        });

        mb.Entity<Reserva>(e =>
        {
            e.HasKey(x => x.ReservaId);
            e.Property(x => x.Estado).HasMaxLength(50).HasDefaultValue("pendiente");
            e.HasOne(x => x.Habitacion)
             .WithMany(h => h.Reservas)
             .HasForeignKey(x => x.HabitacionId)
             .OnDelete(DeleteBehavior.Restrict);

            e.HasOne(x => x.Huesped)
             .WithMany(g => g.Reservas)
             .HasForeignKey(x => x.HuespedId)
             .OnDelete(DeleteBehavior.Restrict);
        });
    }
}
