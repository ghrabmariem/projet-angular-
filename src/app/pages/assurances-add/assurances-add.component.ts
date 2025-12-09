import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AssuranceService } from '../../services/assurance.service';
import { VehiculeService } from '../../services/vehicule.service';

@Component({
  selector: 'app-assurance-add',
  standalone:false,
  templateUrl: './assurances-add.component.html',
  styleUrls: ['./assurances-add.component.scss']
})
export class AssurancesAddComponent implements OnInit {
  assurance: any = { cout: 0, details: '', type: '',vehiculeId:0 }; // Définition de l'objet client
  vehicule:any[]=[];

  constructor(
    private assuranceService: AssuranceService,
    private vehiculeService:VehiculeService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadVehicule();  }

     // Charger la liste des vehicules
     loadVehicule() {
    this.vehiculeService.getAllVehicules().subscribe((vehicule) => {
      this.vehicule = vehicule;
    });
  }

  // Soumettre le formulaire pour ajouter un client
  onSubmit() {
    if (!this.assurance.cout || !this.assurance.details || !this.assurance.type|| !this.assurance.vehiculeId) {
      alert("Veuillez remplir tous les champs.");
      return;
    }

    // Récupérer le rendez-vous par ID
    this.vehiculeService.getVehiculeById(this.assurance.vehiculeId).subscribe(vehicule => {
      // Créer l'objet consultation avec l'objet Rendezvous complet
      const newAssurance = {
        ...this.assurance,  // Copie des propriétés existantes
        cout: parseFloat(this.assurance.cout), // Convertir le coût en nombre
        vehicule: vehicule  // Objet Rendezvous complet
      };

      // Ajouter la consultation via le service
      this.assuranceService.OnAddAssurance(newAssurance).subscribe({
        next: () => {
          this.router.navigate(['/assurances']);  // Rediriger après ajout
        },
        error: (err) => {
          console.error('Erreur lors de l\'ajout assurance : ', err);
        }
      });
    });
  }

  goBack() {
    this.router.navigate(['/assurances']);
  }
}
