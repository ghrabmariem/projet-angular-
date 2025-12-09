import { Component, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';
import { EventEmitter } from '@angular/core';
import { Client, ClientService } from '../../services/client.service';
import { Vehicule, VehiculeService } from '../../services/vehicule.service';
import { Gestionnaire, GestionnaireService } from '../../services/gestionnaire.service';
import { LocationService } from '../../services/location.service';

@Component({
  selector: 'app-location-add',
  standalone:false,
  templateUrl: './locations-add.component.html',
  styleUrls: ['./locations-add.component.scss']
})
export class LocationsAddComponent implements OnInit {
  location: any = { dateLoc: '0', dateRetour: '', prix:0,vehiculeId:0,clientId:0,gestionnaireId:0 }; // Définition de l'objet client
  client: Client[] = [];
  vehicule: Vehicule[] = [];
  gestionnaire: Gestionnaire[] = [];

  constructor(
    private locationService: LocationService,
    private clientService: ClientService,
    private vehiculeService: VehiculeService,
    private gestionnaireService: GestionnaireService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadVehicule();
    this.loadClient();
    this.loadGestionnaire();
  }


  // Charger la liste des vehicules
  loadVehicule() {
    this.vehiculeService.getAllVehicules().subscribe((vehicule) => {
      this.vehicule = vehicule;
   });
  }
    // Charger la liste des vehicules
  loadClient() {
      this.clientService.getAllClients().subscribe((client) => {
        this.client = client;
      });
    }
    // Charger la liste des vehicules
    loadGestionnaire() {
    this.gestionnaireService.getAllGestionnaires().subscribe((gestionnaire) => {
      this.gestionnaire = gestionnaire;
     });
    }



  onSubmit(): void {
    if (!this.location.dateLoc || !this.location.dateRetour || !this.location.prix || !this.location.vehiculeId || !this.location.clientId || !this.location.gestionnaireId) {
      alert('Please fill all the fields.');
      return;
    }

    // Créer l'objet Location avec les données saisies
    const newLocation = {
      ...this.location,
      prix: parseFloat(this.location.prix), // Convertir le prix en nombre
      client: { id: this.location.clientId }, // Préparer les relations
      vehicule: { id: this.location.vehiculeId },
      gestionnaire: { id: this.location.gestionnaireId }
    };

    // Appeler le service pour ajouter la location
    this.locationService.addLocation(newLocation).subscribe({
      next: () => {
        this.router.navigate(['/locations']);  // Rediriger après ajout
      },
      error: (err) => {
        console.error('Erreur lors de l\'ajout de la location :', err);
      }
    });
  }

  goBack() {
    this.router.navigate(['/locations']);
  }
}
