import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Gestionnaire,GestionnaireService } from '../../services/gestionnaire.service';

@Component({
  selector: 'app-gestionnaire-edit',
  standalone: false,

  templateUrl: './gestionnaires-edit.component.html',
  styleUrl: './gestionnaires-edit.component.scss'
})
export class GestionnairesEditComponent {
  gestionnaire: Gestionnaire = { id: 0, nom: '', prenom: '', contact: '' };
  gestionnaires: any[] = [];
  isEditMode: boolean = true; // Mode édition

  constructor(
    private gestionnaireService: GestionnaireService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    const gestionnaireId = +this.route.snapshot.paramMap.get('id')!;
    if (gestionnaireId) {
      this.loadGestionnaire(gestionnaireId);
    }
  }

  // Charger un gestionnaire pour modification
  loadGestionnaire(id: number) {
    this.gestionnaireService.getGestionnaireById(id).subscribe((gestionnaire) => {
      this.gestionnaire = gestionnaire;
    });
  }

  onSubmit() {
    if (!this.gestionnaire.id) {
      console.error('ID du gestionnaire est manquant ou invalide');
      alert('Impossible de modifier le gestionnaire. L\'ID est manquant.');
      return;
    }

    console.log('Objet gestionnaire avant mise à jour:', this.gestionnaire);

    this.gestionnaireService.updateGestionnaire(this.gestionnaire.id, this.gestionnaire).subscribe({
      next: () => {
        console.log('Client mis à jour avec succès, ID:', this.gestionnaire.id);
        this.router.navigate(['/gestionnaires']); // Naviguer après mise à jour
      },
      error: (err) => {
        console.error('Erreur lors de la modification du client (ID ' + this.gestionnaire.id + ') : ', err);
      }
    });
  }

  goBack() {
    this.router.navigate(['/gestionnaires']);
  }
}
