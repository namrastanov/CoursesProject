using MyCourses.Application.Common.Exceptions;
using MyCourses.Application.PriceEngine.Enums;
using MyCourses.Application.PriceEngine.Models;

namespace MyCourses.Application.PriceEngine;

internal static class PriceCalculator
{
    internal static decimal CalculateFinalPrice(PriceFormer priceFormer)
    {
        var price = priceFormer.BasePrice;

        price = ApplyPrmiumModifier(priceFormer.PremiumAddectType, price);
        price = ApplyAgeModifier(priceFormer.Under18, price);
        price = ApplyPreviusEnrollmentsModifier(priceFormer.HasPreviousEnrollments, price);

        return Math.Round(price, 2, MidpointRounding.AwayFromZero);
    }

    private static decimal ApplyPrmiumModifier(PremiumAffectType premiumAffectType, decimal price)
    {
        switch (premiumAffectType)
        {
            case PremiumAffectType.ReturningStudent: return price * 1.1m;
            case PremiumAffectType.NewStudent: return price * 1.2m;
            case PremiumAffectType.VipStudent: return price * 0.5m;
            default: throw new PriceCalculationException("Premium affect incositency");
        }
    }

    private static decimal ApplyAgeModifier(bool isUnder18, decimal price)
    {
        return isUnder18 ? price * 0.8m : price;
    }

    private static decimal ApplyPreviusEnrollmentsModifier(bool hasPreviousEnrollments, decimal price)
    {
        return hasPreviousEnrollments ? price * 0.9m : price;
    }
}
