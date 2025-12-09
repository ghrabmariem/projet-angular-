import { Component, OnInit } from '@angular/core';
import { VehiculeService } from '../../services/vehicule.service';
import { GestionnaireService } from '../../services/gestionnaire.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-vehicule-add',
  standalone:false,
  templateUrl: './vehicules-add.component.html',
  styleUrls: ['./vehicules-add.component.scss']
})
export class VehiculesAddComponent implements OnInit {
  vehicule: any = {
    marque: '',
    model: '',
    immat: '',
    gestionnaireId: null
  };
  gestionnaires: any[] = [];

  constructor(
    private vehiculeService: VehiculeService,
    private gestionnaireService: GestionnaireService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Charger les gestionnaires pour la sélection
    this.gestionnaireService.getAllGestionnaires().subscribe((data) => {
      this.gestionnaires = data;
    });
  }

  onSubmit(): void {
    const newVehicule = {
      ...this.vehicule,
      gestionnaire: { id: this.vehicule.gestionnaireId } // Préparez l'objet Gestionnaire
    };

    this.vehiculeService.addVehicule(newVehicule).subscribe(() => {
      this.router.navigate(['/vehicules']); // Redirection après succès
    });
  }

  goBack() {
    this.router.navigate(['/vehicules']);
  }
}