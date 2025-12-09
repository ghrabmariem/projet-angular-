import { Directive, ElementRef, HostListener, Input } from '@angular/core';

/**
 * Directive to highlight elements on hover
 * Usage: <div appHighlight highlightColor="yellow">Content</div>
 */
@Directive({
  selector: '[appHighlight]',
  standalone: false
})
export class HighlightDirective {
  @Input() highlightColor: string = '#ffff00';

  /**
   * Constructor to access the DOM element
   * @param el - Reference to the host element
   */
  constructor(private el: ElementRef) {}

  /**
   * Apply highlight color on mouse enter
   */
  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.el.nativeElement.style.backgroundColor = this.highlightColor;
    this.el.nativeElement.style.transition = 'background-color 0.3s ease';
  }

  /**
   * Remove highlight color on mouse leave
   */
  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.el.nativeElement.style.backgroundColor = 'transparent';
  }
}
