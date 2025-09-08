using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using ajgre_technical_interview.Core.Entities;

namespace ajgre_technical_interview.Core.Interfaces
{
    public interface ISanctionedEntityRepository
    {
        Task<IList<SanctionedEntity>> GetSanctionedEntities();

        Task<SanctionedEntity> GetSanctionedEntityById(Guid id);

        Task<SanctionedEntity> CreateSanctionedEntity(SanctionedEntity sanctionedEntity);

        bool Exists(string name, string domicile);
    }
}
