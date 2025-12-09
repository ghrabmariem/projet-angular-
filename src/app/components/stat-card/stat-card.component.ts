import { Component, Input } from '@angular/core';

/**
 * Reusable Stat Card Component
 * Displays a single statistic with title and value
 * Used inside Dashboard Component (Nested Component)
 */
@Component({
  selector: 'app-stat-card',
  standalone: false,
  template: `
    <div [ngClass]="getCardClasses()">
      <div>
        <p class="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">{{ title }}</p>
        <p class="text-4xl font-bold text-slate-900 mb-2">{{ value }}</p>
        <small class="text-sm text-slate-600" *ngIf="description">{{ description }}</small>
      </div>
      <div class="text-5xl opacity-20 ml-4">
        <i [ngClass]="'fa ' + icon" *ngIf="icon"></i>
      </div>
    </div>
  `,
  styles: [`
    /* Base styles using ::ng-deep for component isolation */
    :host {
      display: block;
    }
  `]
})
export class StatCardComponent {
  /**
   * Title of the statistic
   */
  @Input() title: string = '';

  /**
   * Value to display
   */
  @Input() value: string | number = 0;

  /**
   * Optional description text
   */
  @Input() description: string = '';

  /**
   * Color theme: blue, green, orange, red
   */
  @Input() color: string = 'blue';

  /**
   * Font Awesome icon class
   */
  @Input() icon: string = '';

  /**
   * Returns Tailwind CSS classes based on color prop
   */
  getCardClasses(): string {
    const baseClasses = 'bg-white rounded-lg shadow-md p-6 border-l-4 flex justify-between items-start hover:shadow-lg transition-shadow duration-300';
    
    const colorClasses: { [key: string]: string } = {
      'blue': 'border-blue-500',
      'green': 'border-emerald-500',
      'orange': 'border-orange-500',
      'red': 'border-red-500',
      'purple': 'border-purple-500',
      'cyan': 'border-cyan-500'
    };

    return `${baseClasses} ${colorClasses[this.color] || colorClasses['blue']}`;
  }
}

