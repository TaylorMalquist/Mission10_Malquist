using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Mission10_Malquist.Data;

namespace Mission10_Malquist.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BowlerController : ControllerBase
    {

        private BowlingLeagueContext _context;

        public BowlerController(BowlingLeagueContext temp) 
        {
            _context = temp;
        }

        [HttpGet(Name = "GetBowler")]
        public IEnumerable<Bowler> Get()
        {
            var bowlerList = _context.Bowlers
                .Where(x => x.Team.TeamName == "Marlins" || x.Team.TeamName == "Sharks")
                .Include(x => x.Team)
                .ToList();

            return (bowlerList);
        }


    }
}
