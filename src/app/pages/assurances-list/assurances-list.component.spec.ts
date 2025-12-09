import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssuranceListComponent } from './assurances-list.component';

describe('AssurancesListComponent', () => {
  let component: AssuranceListComponent;
  let fixture: ComponentFixture<AssuranceListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AssuranceListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AssuranceListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
