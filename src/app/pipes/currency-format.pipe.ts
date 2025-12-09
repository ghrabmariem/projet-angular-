import { Pipe, PipeTransform } from '@angular/core';

/**
 * Pipe to format currency with Tunisian Dinar
 * Transforms a number to currency format: X,XXX.XX TND
 * Example: 1500 -> 1,500.00 TND
 */
@Pipe({
  name: 'currencyFormat',
  standalone: false
})
export class CurrencyFormatPipe implements PipeTransform {
  /**
   * Transforms a number to formatted currency string
   * @param value - The number to format
   * @param currency - Currency code (default: TND)
   * @returns Formatted currency string
   */
  transform(value: number | string, currency: string = 'TND'): string {
    if (!value) return `0.00 ${currency}`;
    
    const numValue = typeof value === 'string' ? parseFloat(value) : value;
    
    if (isNaN(numValue)) return value.toString();
    
    return `${numValue.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })} ${currency}`;
  }
}
