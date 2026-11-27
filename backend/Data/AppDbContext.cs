using Microsoft.EntityFrameworkCore;
using RecruiterHubBackend.Models;

namespace RecruiterHubBackend.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Candidate> Candidates { get; set; }
    }
}
