using MyCourses.Application.PriceEngine.Enums;

namespace MyCourses.Application.PriceEngine.Models;

internal class PriceFormer
{
    internal decimal BasePrice { get; set; }
    internal PremiumAffectType PremiumAddectType { get; set; }
    internal bool Under18 { get; set; }
    internal bool HasPreviousEnrollments { get; set; }
}
