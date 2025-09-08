using System;
using System.ComponentModel.DataAnnotations;

namespace ajgre_technical_interview.Core.Entities
{
    public class SanctionedEntity
    {
        public Guid Id { get; set; } = Guid.NewGuid();

        [Required]
        public string Name { get; set; } = string.Empty;

        [Required]
        public string Domicile { get; set; } = string.Empty;
        public bool Accepted { get; set; }
    }
}
