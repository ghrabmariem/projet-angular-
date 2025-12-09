import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { LocationService } from '../../services/location.service';
import { GestionnaireService } from '../../services/gestionnaire.service';
import { VehiculeService } from '../../services/vehicule.service';
import { ClientService } from '../../services/client.service';

@Component({
  selector: 'app-location-edit',
  standalone: false,
  templateUrl: './locations-edit.component.html',
  styleUrls: ['./locations-edit.component.scss']
})
export class LocationsEditComponent {
  location: any = { id: 0, dateLoc: '', dateRetour: '', prix: 0, client: { id: 0 }, vehicule: { id: 0 } };
  clients: any[] = []; // Liste des clients
  vehicules: any[] = []; // Liste des véhicules
  gestionnaires: any[] = []; // Liste des gestionnaires
  isEditMode: boolean = true; // Mode édition

  constructor(
    private locationService: LocationService,
    private clientService: ClientService,
    private vehiculeService: VehiculeService,
    private gestionnaireService: GestionnaireService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    const locationId = +this.route.snapshot.paramMap.get('id')!;

    // Charger les clients, véhicules, et gestionnaires
    this.loadClients();
    this.loadVehicules();
    this.loadGestionnaires();

    // Charger la location existante pour modification
    if (locationId) {
      this.loadLocation(locationId);
    }
  }

  loadClients() {
    this.clientService.getAllClients().subscribe((clients) => {
      this.clients = clients;
    });
  }

  loadVehicules() {
    this.vehiculeService.getAllVehicules().subscribe((vehicules) => {
      this.vehicules = vehicules;
    });
  }

  loadGestionnaires() {
    this.gestionnaireService.getAllGestionnaires().subscribe((gestionnaires) => {
      this.gestionnaires = gestionnaires;
    });
  }

  loadLocation(id: number) {
    this.locationService.getLocationById(id).subscribe((location) => {
      this.location = location;
    });
  }

  onSubmit() {
    if (!this.location.client.id || !this.location.vehicule.id || !this.location.dateLoc || !this.location.dateRetour || !this.location.prix) {
      alert("Veuillez remplir tous les champs avant de soumettre.");
      return;
    }

    if (!this.location.id) {
      console.error('ID de la location manquant ou invalide');
      alert('Impossible de modifier la location. L\'ID est manquant.');
      return;
    }

    console.log('Objet Location avant mise à jour:', this.location);

    this.locationService.updateLocation(this.location.id, this.location).subscribe({
      next: () => {
        console.log('Location mise à jour avec succès, ID:', this.location.id);
        this.router.navigate(['/locations']); // Redirection après mise à jour
      },
      error: (err) => {
        console.error('Erreur lors de la modification de la location (ID ' + this.location.id + ') : ', err);
      }
    });
  }

  goBack() {
    this.router.navigate(['/locations']);
  }
}
