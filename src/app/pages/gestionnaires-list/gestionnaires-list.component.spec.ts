import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionnaireListComponent } from './gestionnaires-list.component';

describe('GestionnairesListComponent', () => {
  let component: GestionnaireListComponent;
  let fixture: ComponentFixture<GestionnaireListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GestionnaireListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GestionnaireListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
