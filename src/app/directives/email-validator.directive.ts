import { Directive, ElementRef, Input, OnInit } from '@angular/core';

/**
 * Directive to validate email input fields
 * Usage: <input appEmailValidator>
 * Changes border color to red if invalid, green if valid
 */
@Directive({
  selector: '[appEmailValidator]',
  standalone: false
})
export class EmailValidatorDirective implements OnInit {
  @Input() borderColor: string = '#dc3545';

  /**
   * Constructor to access the DOM element
   * @param el - Reference to the host element
   */
  constructor(private el: ElementRef) {}

  /**
   * Initialize directive and setup event listeners
   */
  ngOnInit(): void {
    this.setupValidation();
  }

  /**
   * Setup email validation with real-time feedback
   */
  private setupValidation(): void {
    const input = this.el.nativeElement as HTMLInputElement;
    
    input.addEventListener('blur', () => {
      this.validateEmail(input);
    });

    input.addEventListener('input', () => {
      if (input.value) {
        this.validateEmail(input);
      }
    });
  }

  /**
   * Validate email format and update visual feedback
   * @param input - The input element to validate
   */
  private validateEmail(input: HTMLInputElement): void {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isValid = emailPattern.test(input.value);

    if (input.value === '') {
      input.style.borderColor = '#dee2e6';
      input.style.borderWidth = '1px';
    } else if (isValid) {
      input.style.borderColor = '#28a745';
      input.style.borderWidth = '2px';
    } else {
      input.style.borderColor = this.borderColor;
      input.style.borderWidth = '2px';
    }
  }
}
