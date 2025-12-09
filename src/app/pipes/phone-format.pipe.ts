import { Pipe, PipeTransform } from '@angular/core';

/**
 * Pipe to format phone numbers
 * Transforms a phone number string to the format: +216 XXXX XXXX
 * Example: 20348701 -> +216 2034 8701
 */
@Pipe({
  name: 'phoneFormat',
  standalone: false
})
export class PhoneFormatPipe implements PipeTransform {
  /**
   * Transforms a phone number to formatted string
   * @param value - The phone number string to format
   * @returns Formatted phone number string or original value if invalid
   */
  transform(value: string | number): string {
    if (!value) return '';
    
    const phoneString = value.toString().replace(/\D/g, '');
    
    if (phoneString.length < 8) return value.toString();
    
    // Assuming Tunisian phone format (8 digits)
    if (phoneString.length === 8) {
      return `+216 ${phoneString.slice(0, 4)} ${phoneString.slice(4)}`;
    }
    
    return value.toString();
  }
}
