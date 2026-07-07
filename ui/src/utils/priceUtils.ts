/**
 * Price and currency utilities
 */

export const PriceUtils = {
  /**
   * Format price to currency string
   */
  formatPrice: (price: number, currency: string = 'USD'): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(price);
  },

  /**
   * Calculate discount amount
   */
  calculateDiscount: (originalPrice: number, discountPercent: number): number => {
    return originalPrice * (discountPercent / 100);
  },

  /**
   * Calculate price after discount
   */
  priceAfterDiscount: (originalPrice: number, discountPercent: number): number => {
    return originalPrice - PriceUtils.calculateDiscount(originalPrice, discountPercent);
  },

  /**
   * Calculate total for multiple nights
   */
  calculateTotalPrice: (
    pricePerNight: number,
    numberOfNights: number,
    discountPercent: number = 0
  ): number => {
    const subtotal = pricePerNight * numberOfNights;
    return PriceUtils.priceAfterDiscount(subtotal, discountPercent);
  },

  /**
   * Apply tax to price
   */
  applyTax: (price: number, taxPercent: number): number => {
    return price + price * (taxPercent / 100);
  },

  /**
   * Calculate nightly rate from total price
   */
  calculateNightlyRate: (totalPrice: number, numberOfNights: number): number => {
    return totalPrice / numberOfNights;
  },

  /**
   * Format discount percentage
   */
  formatDiscount: (discountPercent: number): string => {
    return `${discountPercent.toFixed(1)}%`;
  },
};
