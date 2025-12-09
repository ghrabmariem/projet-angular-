import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FactureListComponent } from './factures-list.component';

describe('FacturesListComponent', () => {
  let component: FactureListComponent;
  let fixture: ComponentFixture<FactureListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FactureListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FactureListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
