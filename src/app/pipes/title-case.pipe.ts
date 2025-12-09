import { Pipe, PipeTransform } from '@angular/core';

/**
 * Pipe to format names with proper capitalization
 * Transforms a string to title case
 * Example: "islem riguene" -> "Islem Riguene"
 */
@Pipe({
  name: 'titleCase',
  standalone: false
})
export class TitleCasePipe implements PipeTransform {
  /**
   * Transforms a string to title case
   * @param value - The string to transform
   * @returns Title case formatted string
   */
  transform(value: string): string {
    if (!value) return '';
    
    return value
      .toLowerCase()
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }
}
