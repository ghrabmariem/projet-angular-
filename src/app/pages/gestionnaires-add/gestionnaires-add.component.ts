import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GestionnaireService } from '../../services/gestionnaire.service';

@Component({
  selector: 'app-gestionnaire-add',
  standalone: false,
  templateUrl: './gestionnaires-add.component.html',
  styleUrl: './gestionnaires-add.component.scss'
})
export class GestionnairesAddComponent implements OnInit {
  gestionnaire: any = { nom: '', prenom: '', contact: '' }; // Définition de l'objet client

  constructor(
    private gestionnaireService: GestionnaireService,
    private router: Router
  ) {}

  ngOnInit() {
    // Ajouter d'autres initialisations si nécessaire
  }

  // Soumettre le formulaire pour ajouter un client
  onSubmit() {
    const newGestionnaire = { ...this.gestionnaire };

    this.gestionnaireService.addGestionnaire(newGestionnaire).subscribe({
      next: () => {
        this.router.navigate(['/gestionnaires']);
      },
      error: (err) => {
        console.error('Erreur lors de l\'ajout du gestionnaire : ', err);
      }
    });
  }

  goBack() {
    this.router.navigate(['/gestionnaires']);
  }
}