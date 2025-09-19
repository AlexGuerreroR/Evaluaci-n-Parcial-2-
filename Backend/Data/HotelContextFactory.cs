
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;
using Microsoft.Extensions.Configuration;

namespace HotelApi.Data;

// Evita el error de diseño "Unable to create a 'DbContext'..." al ejecutar migrations.
public class HotelContextFactory : IDesignTimeDbContextFactory<HotelContext>
{
    public HotelContext CreateDbContext(string[] args)
    {
        var cfg = new ConfigurationBuilder()
            .SetBasePath(Directory.GetCurrentDirectory())
            .AddJsonFile("appsettings.json", optional: true)
            .AddEnvironmentVariables()
            .Build();

        var conn = cfg.GetConnectionString("DefaultConnection") 
                   ?? "Server=127.0.0.1;Port=3306;Database=hotel_db;User=root;Password=root;TreatTinyAsBoolean=false;";

        var optionsBuilder = new DbContextOptionsBuilder<HotelContext>();
        optionsBuilder.UseMySql(conn, ServerVersion.AutoDetect(conn));

        return new HotelContext(optionsBuilder.Options);
    }
}
