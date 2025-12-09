import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionnairesEditComponent } from './gestionnaires-edit.component';

describe('GestionnairesEditComponent', () => {
  let component: GestionnairesEditComponent;
  let fixture: ComponentFixture<GestionnairesEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GestionnairesEditComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GestionnairesEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
