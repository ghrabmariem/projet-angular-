import { Component, OnInit } from '@angular/core';
import { FactureService } from '../../services/facture.service';
import { LocationService } from '../../services/location.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-facture-add',
  standalone: false,
  templateUrl: './factures-add.component.html',
  styleUrl: './factures-add.component.scss'
})
export class FacturesAddComponent implements OnInit {
  facture: any = { dateFact: '', montantTot: 0, locationId: null }; // Objet pour la nouvelle facture
  locations: any[] = []; // Liste des locations disponibles

  constructor(
    private factureService: FactureService,
    private locationService: LocationService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadLocations(); // Charger les locations disponibles
  }

  // Charger la liste des locations
  loadLocations() {
    this.locationService.getAllLocations().subscribe({
      next: (locations) => {
        console.log('Locations loaded successfully:', locations);
        this.locations = locations;
      },
      error: (err) => {
        console.error('Error loading locations:', err);
        alert('Erreur lors du chargement des locations. Vérifiez la console.');
      }
    });
  }

  // Soumettre le formulaire pour ajouter une facture
  onSubmit() {
    if (!this.facture.dateFact || !this.facture.montantTot || !this.facture.locationId) {
      alert('Veuillez remplir tous les champs.');
      return;
    }

    // Récupérer la location par ID
    this.locationService.getLocationById(this.facture.locationId).subscribe(location => {
      // Créer l'objet facture avec l'objet Location complet
      const newFacture = {
        ...this.facture, // Copie des propriétés existantes
        dateFact: new Date(this.facture.dateFact), // Assurez-vous que la date est bien formatée
        location: location // Objet Location complet
      };

      // Ajouter la facture via le service
      this.factureService.addFacture(newFacture).subscribe({
        next: () => {
          this.router.navigate(['/factures']); // Rediriger après ajout
        },
        error: (err) => {
          console.error('Erreur lors de l\'ajout de la facture : ', err);
        }
      });
    });
  }

  goBack() {
    this.router.navigate(['/factures']);
  }
}
