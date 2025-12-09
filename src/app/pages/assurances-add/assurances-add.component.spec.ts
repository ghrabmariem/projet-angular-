import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssurancesAddComponent } from './assurances-add.component';

describe('AssurancesAddComponent', () => {
  let component: AssurancesAddComponent;
  let fixture: ComponentFixture<AssurancesAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AssurancesAddComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AssurancesAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
