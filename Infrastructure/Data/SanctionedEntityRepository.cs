using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using ajgre_technical_interview.Core.Entities;
using ajgre_technical_interview.Core.Interfaces;

namespace ajgre_technical_interview.Infrastructure.Data
{
    public class SanctionedEntityRepository : ISanctionedEntityRepository
    {
        private static readonly IList<SanctionedEntity> SanctionedEntities = new List<SanctionedEntity>
        {
            new SanctionedEntity { Name = "Forbidden Company", Domicile = "Mars", Accepted = false },
            new SanctionedEntity { Name = "Allowed Company", Domicile = "Venus", Accepted = true },
            new SanctionedEntity { Name = "Good Ltd", Domicile = "Saturn", Accepted = true },
            new SanctionedEntity { Name = "Evil Plc", Domicile = "Venus", Accepted = false }
        };

        public Task<IList<SanctionedEntity>> GetSanctionedEntities()
        {
            IList<SanctionedEntity> entities = SanctionedEntities
                .OrderBy(e => e.Name)
                .ThenBy(e => e.Domicile)
                .ToList();

            return Task.FromResult(entities);
        }
        public Task<SanctionedEntity> GetSanctionedEntityById(Guid id)
        {
            return Task.FromResult(SanctionedEntities.First(e => e.Id.Equals(id)));
        }

        public Task<SanctionedEntity> CreateSanctionedEntity(SanctionedEntity entity)
        {
            entity.Id = Guid.NewGuid();
            SanctionedEntities.Add(entity);
            return Task.FromResult(entity);

        }
        public bool Exists(string name, string domicile)
        {
            return SanctionedEntities.Any(e =>
                string.Equals(e.Name, name, StringComparison.OrdinalIgnoreCase) &&
                string.Equals(e.Domicile, domicile, StringComparison.OrdinalIgnoreCase));
        }
    }
}


