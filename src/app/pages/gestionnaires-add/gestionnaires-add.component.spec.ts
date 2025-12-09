import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionnairesAddComponent } from './gestionnaires-add.component';

describe('GestionnairesAddComponent', () => {
  let component: GestionnairesAddComponent;
  let fixture: ComponentFixture<GestionnairesAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GestionnairesAddComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GestionnairesAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
