using ajgre_technical_interview.Models;
using ajgre_technical_interview.Services;
using Microsoft.AspNetCore.Mvc;

namespace ajgre_technical_interview.Controllers
{
    [ApiController]
    [Route("api/sanctioned-entities")]
    public class SanctionedEntitiesController : ControllerBase
    {
        private readonly IDatabaseService _databaseService;
        private readonly ILogger<SanctionedEntitiesController> _logger;

        public SanctionedEntitiesController(IDatabaseService databaseService, ILogger<SanctionedEntitiesController> logger)
        {
            _databaseService = databaseService;
            _logger = logger;
        }


        [HttpGet]
        public async Task<IActionResult> GetSanctionedEntities()
        {
            try
            {
                var entities = await _databaseService.GetSanctionedEntitiesAsync();
                return Ok(entities);
            }
            catch (Exception ex)
            {
                //A little logging is always nice to have!
                _logger.LogError(ex, $"Exception occured in route '{nameof(GetSanctionedEntities)}'");
                return Problem(ex.Message);
            }

        }

        [HttpPost]
        public async Task<IActionResult> CreateSanctionEntity([FromBody] SanctionedEntity newSanctionEntity)
        {
            try
            {
                var newEntity = await _databaseService.CreateSanctionedEntityAsync(newSanctionEntity);
                return Ok(newEntity);
            }
            catch (Exception ex)
            {
                //A little logging is always nice to have!
                _logger.LogError(ex, $"Exception occured in route '{nameof(CreateSanctionEntity)}'");
                return Problem(ex.Message);
            }
        }
    }
}
