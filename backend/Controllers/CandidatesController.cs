using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RecruiterHubBackend.Data;
using RecruiterHubBackend.Models;
using System.Text;
using System.Threading.Tasks;
using System.Linq;
using System.Collections.Generic;

namespace RecruiterHubBackend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CandidatesController : ControllerBase
    {
        private readonly AppDbContext _db;

        public CandidatesController(AppDbContext db)
        {
            _db = db;
        }

        // GET api/candidates?college=xxx&branch=yyy&band=A&minScore=80&maxScore=100
        [HttpGet]
        public async Task<IActionResult> GetCandidates([FromQuery] string college, [FromQuery] string branch,
            [FromQuery] string band, [FromQuery] double? minScore, [FromQuery] double? maxScore)
        {
            var query = _db.Candidates.AsQueryable();

            if (!string.IsNullOrWhiteSpace(college))
                query = query.Where(c => c.CollegeName.Contains(college));

            if (!string.IsNullOrWhiteSpace(branch))
                query = query.Where(c => c.TechnicalSkills != null && c.TechnicalSkills.Contains(branch));

            if (!string.IsNullOrWhiteSpace(band))
                query = query.Where(c => c.PgestBand == band);

            if (minScore.HasValue)
                query = query.Where(c => c.GestScore >= minScore.Value);

            if (maxScore.HasValue)
                query = query.Where(c => c.GestScore <= maxScore.Value);

            var candidates = await query.ToListAsync();

            return Ok(candidates);
        }

        // POST api/candidates/export
        [HttpPost("export")]
        public async Task<IActionResult> ExportCandidatesCSV([FromBody] FilterParams filters)
        {
            var query = _db.Candidates.AsQueryable();

            if (!string.IsNullOrWhiteSpace(filters.College))
                query = query.Where(c => c.CollegeName.Contains(filters.College));

            if (!string.IsNullOrWhiteSpace(filters.Branch))
                query = query.Where(c => c.TechnicalSkills != null && c.TechnicalSkills.Contains(filters.Branch));

            if (!string.IsNullOrWhiteSpace(filters.Band))
                query = query.Where(c => c.PgestBand == filters.Band);

            if (filters.MinScore.HasValue)
                query = query.Where(c => c.GestScore >= filters.MinScore.Value);

            if (filters.MaxScore.HasValue)
                query = query.Where(c => c.GestScore <= filters.MaxScore.Value);

            var candidates = await query.ToListAsync();

            var csv = GenerateCsv(candidates);

            var bytes = Encoding.UTF8.GetBytes(csv);

            return File(bytes, "text/csv", "candidates_export.csv");
        }

        private string GenerateCsv(List<Candidate> candidates)
        {
            var sb = new StringBuilder();
            sb.AppendLine("Student Name,Rank,Percentile,College Name,GEST Band,GEST Score,Technical Skills");

            foreach (var c in candidates)
            {
                sb.AppendLine($"\"{c.Name}\",{c.Rank},{c.Percentile},\"{c.CollegeName}\",\"{c.PgestBand}\",{c.GestScore},\"{c.TechnicalSkills}\"");
            }
            return sb.ToString();
        }
    }

    public class FilterParams
    {
        public string? College { get; set; }
        public string? Branch { get; set; }
        public string? Band { get; set; }
        public double? MinScore { get; set; }
        public double? MaxScore { get; set; }
    }
}
