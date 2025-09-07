using ajgre_technical_interview.Core.Entities;
using ajgre_technical_interview.Core.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace ajgre_technical_interview.API.Controllers
{
    [ApiController]
    [Route("api/sanctioned-entities")]
    public class SanctionedEntitiesController : ControllerBase
    {
        private readonly ISanctionedEntityRepository _sanctionedEntityRepository;

        public SanctionedEntitiesController(ISanctionedEntityRepository repository)
        {
            _sanctionedEntityRepository = repository;

        }

        [HttpGet]
        public async Task<IActionResult> GetSanctionedEntities()
        {
            try
            {
                var entities = await _sanctionedEntityRepository.GetSanctionedEntities();
                return Ok(entities);
            }
            catch (Exception ex)
            {
                return Problem(ex.Message);
            }

        }

        [HttpPost]
        public async Task<ActionResult<SanctionedEntity>> Create(SanctionedEntity entity)
        {
                if (_sanctionedEntityRepository.Exists(entity.Name, entity.Domicile))
                {
                    return Conflict(new
                    {
                        message = $"A sanctioned entity with name '{entity.Name}' and domicile '{entity.Domicile}' already exists."
                    });
                }
                var created = await _sanctionedEntityRepository.CreateSanctionedEntity(entity);

                return StatusCode(201, created);
            }

        }
}
