using Microsoft.EntityFrameworkCore;
using InvoiceManager.Models;

namespace InvoiceManager.Data;

public class InvoiceDbContext : DbContext
{
    public InvoiceDbContext(DbContextOptions<InvoiceDbContext> options) : base(options)
    {
    }

    public DbSet<Invoice> Invoices { get; set; }
    public DbSet<AppConfiguration> Configurations { get; set; }
    public DbSet<Client> Clients { get; set; }
    public DbSet<Bank> Banks { get; set; }
    public DbSet<Service> Services { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<Invoice>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.InvoiceNumber).IsRequired().HasMaxLength(50);
            entity.Property(e => e.BilledMonth).HasMaxLength(50);
            entity.Property(e => e.FromName).IsRequired().HasMaxLength(200);
            entity.Property(e => e.BillToName).IsRequired().HasMaxLength(200);
            entity.Property(e => e.BillToAddress).IsRequired().HasMaxLength(500);
            entity.Property(e => e.ServiceName).HasMaxLength(200);
            entity.Property(e => e.Description).IsRequired();
            entity.Property(e => e.Amount).HasColumnType("decimal(18,2)");
            entity.Property(e => e.AmountInWords).HasMaxLength(500);
        });

        modelBuilder.Entity<AppConfiguration>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Key).IsRequired().HasMaxLength(100);
            entity.HasIndex(e => e.Key).IsUnique();
        });

        modelBuilder.Entity<Client>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Name).IsRequired().HasMaxLength(200);
            entity.Property(e => e.Address).IsRequired().HasMaxLength(500);
            entity.Property(e => e.BillingContactName).HasMaxLength(200);
            entity.Property(e => e.BillingContactEmail).HasMaxLength(200);
            entity.Property(e => e.DefaultAmount).HasColumnType("decimal(18,2)");
        });

        modelBuilder.Entity<Bank>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Name).IsRequired().HasMaxLength(100);
            entity.Property(e => e.AccountName).IsRequired().HasMaxLength(200);
            entity.Property(e => e.AccountNumber).IsRequired().HasMaxLength(50);
            entity.Property(e => e.BankName).IsRequired().HasMaxLength(200);
            entity.Property(e => e.Branch).IsRequired().HasMaxLength(100);
            entity.Property(e => e.SwiftCode).IsRequired().HasMaxLength(20);
        });

        modelBuilder.Entity<Service>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Name).IsRequired().HasMaxLength(200);
        });

        SeedData(modelBuilder);
    }

    private void SeedData(ModelBuilder modelBuilder)
    {
        var now = new DateTime(2025, 1, 1, 0, 0, 0, DateTimeKind.Utc);


        modelBuilder.Entity<AppConfiguration>().HasData(
            new AppConfiguration
            {
                Id = 1,
                Key = "DefaultFromName",
                Value = "John Doe",
                UpdatedAt = now
            },
            new AppConfiguration
            {
                Id = 2,
                Key = "InvoiceNumberCounter",
                Value = "1",
                UpdatedAt = now
            },
            new AppConfiguration
            {
                Id = 3,
                Key = "InvoiceNumberPrefix",
                Value = "",
                UpdatedAt = now
            }
        );
    }
}
