import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StatCardComponent } from './stat-card.component';

describe('StatCardComponent', () => {
  let component: StatCardComponent;
  let fixture: ComponentFixture<StatCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [StatCardComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(StatCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  /**
   * Test: Component should be created
   */
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  /**
   * Test: Component should display the correct title
   */
  it('should display the title input', () => {
    component.title = 'Total Vehicles';
    fixture.detectChanges();
    const compiled = fixture.nativeElement;
    expect(compiled.textContent).toContain('Total Vehicles');
  });

  /**
   * Test: Component should display the correct value
   */
  it('should display the value input', () => {
    component.value = 42;
    fixture.detectChanges();
    const compiled = fixture.nativeElement;
    expect(compiled.textContent).toContain('42');
  });

  /**
   * Test: Component should apply the correct color class
   */
  it('should apply correct color class', () => {
    component.color = 'blue';
    fixture.detectChanges();
    const statCard = fixture.nativeElement.querySelector('.stat-card');
    expect(statCard.classList.contains('stat-blue')).toBeTruthy();
  });

  /**
   * Test: Component should display description when provided
   */
  it('should display description when provided', () => {
    component.description = 'Active vehicles';
    fixture.detectChanges();
    const compiled = fixture.nativeElement;
    expect(compiled.textContent).toContain('Active vehicles');
  });

  /**
   * Test: Component should not display description when empty
   */
  it('should not display description when empty', () => {
    component.description = '';
    fixture.detectChanges();
    const descriptionElement = fixture.nativeElement.querySelector('.stat-description');
    expect(descriptionElement).toBeFalsy();
  });
});
