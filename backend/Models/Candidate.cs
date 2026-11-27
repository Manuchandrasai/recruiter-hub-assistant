using System.ComponentModel.DataAnnotations;

namespace RecruiterHubBackend.Models
{
    public class Candidate
    {
        [Key]
        public int UserId { get; set; }

        public string Name { get; set; }
        
        public int Rank { get; set; }
        
        public double Percentile { get; set; }
        
        public string CollegeName { get; set; }
        
        public string PgestBand { get; set; }
        
        public double? GestScore { get; set; }
        
        public string TechnicalSkills { get; set; }
    }
}
