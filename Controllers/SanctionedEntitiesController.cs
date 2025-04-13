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

        public SanctionedEntitiesController(IDatabaseService databaseService)
        {
            _databaseService = databaseService;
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
                return Problem(ex.Message);
            }
        }

        [HttpPost]
        public async Task<IActionResult> CreateSanctionedEntityAsync(SanctionedEntity sanctionedEntity)
        {
            try
            {
                if (string.IsNullOrEmpty(sanctionedEntity.Name) ||
                    string.IsNullOrEmpty(sanctionedEntity.Domicile))
                {
                    return Problem("Name and Domicile must be provided");
                }

                var entity = await _databaseService.GetSanctionedEntityByNameAndDomicileAsync(sanctionedEntity.Name, sanctionedEntity.Domicile);

                if (entity != null)
                {
                    return Conflict($"Sanctioned entity already exists with name: {sanctionedEntity.Name} and domicile: {sanctionedEntity.Domicile}");
                }

                entity = await _databaseService.CreateSanctionedEntityAsync(sanctionedEntity);

                return Ok(entity);
            }
            catch (Exception ex)
            {
                return Problem(ex.Message);
            }
        }
    }
}
