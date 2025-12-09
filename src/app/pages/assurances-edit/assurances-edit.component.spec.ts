import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssurancesEditComponent } from './assurances-edit.component';

describe('AssurancesEditComponent', () => {
  let component: AssurancesEditComponent;
  let fixture: ComponentFixture<AssurancesEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AssurancesEditComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AssurancesEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
