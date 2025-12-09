import { Component } from '@angular/core';
import { Vehicule,VehiculeService } from '../../services/vehicule.service';
import { GestionnaireService } from '../../services/gestionnaire.service';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-vehicule-edit',
  standalone: false,

  templateUrl: './vehicules-edit.component.html',
  styleUrl: './vehicules-edit.component.scss'
})
export class VehiculesEditComponent {

  vehicule: Vehicule = { id: 0, marque: '', model: '', immat: '', gestionnaire: 0};
  gestionnaires: any[] = []; // Liste des spécialités
  isEditMode: boolean = true; // Mode édition

  constructor(
    private vehiculeService: VehiculeService,
    private gestionnaireService: GestionnaireService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    // Récupérer l'ID du médecin depuis l'URL
    const vehiculeId = +this.route.snapshot.paramMap.get('id')!;

    // Charger les spécialités disponibles
    this.loadGestionnaires();

    // Charger le médecin existant pour le modifier
    if (vehiculeId) {
      this.loadVehicule(vehiculeId);
    }
  }

  // Charger les spécialités
  loadGestionnaires() {
    this.gestionnaireService.getAllGestionnaires().subscribe((gestionnaires) => {
      this.gestionnaires = gestionnaires;
    });
  }

  // Charger un médecin pour modification
  loadVehicule(id: number) {
    this.vehiculeService.getVehiculeById(id).subscribe((vehicule) => {
      this.vehicule = vehicule;
    });
  }

  // Soumettre le formulaire
  onSubmit() {
    if (!this.vehicule.gestionnaire.id) {
      alert("Veuillez sélectionner un gestionnaire.");
      return;
    }

    // Vérifier que l'ID du médecin est valide avant de soumettre
    if (!this.vehicule.id) {
      console.error('ID du vehicule est manquant ou invalide');
      alert('Impossible de modifier la vehicule. L\'ID est manquant.');
      return;
    }

    console.log('Objet Vehicule avant mise à jour:', this.vehicule);

    // Appel au service pour mettre à jour le médecin en utilisant l'ID récupéré
    this.vehiculeService.updateVehicule(this.vehicule.id, this.vehicule).subscribe({
      next: () => {
        console.log('Vehicule mis à jour avec succès, ID:', this.vehicule.id);
        this.router.navigate(['/vehicules']); // Naviguer après mise à jour
      },
      error: (err) => {
        console.error('Erreur lors de la modification de la vehicule (ID ' + this.vehicule.id + ') : ', err);
      }
    });
  }

  goBack() {
    this.router.navigate(['/vehicules']);
  }

}

