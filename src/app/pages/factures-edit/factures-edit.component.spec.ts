import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FacturesEditComponent } from './factures-edit.component';

describe('FacturesEditComponent', () => {
  let component: FacturesEditComponent;
  let fixture: ComponentFixture<FacturesEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FacturesEditComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FacturesEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
