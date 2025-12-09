import { Component, OnInit } from '@angular/core';
import { FactureService } from '../../services/facture.service';
import { LocationService } from '../../services/location.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-facture-edit',
  standalone: false,
  templateUrl: './factures-edit.component.html',
  styleUrl: './factures-edit.component.scss'
})
export class FacturesEditComponent implements OnInit {
  facture: any = {}; // Objet pour la facture
  locations: any[] = []; // Liste des locations disponibles
  id!: number; // ID de la facture à éditer

  constructor(
    private route: ActivatedRoute,
    private factureService: FactureService,
    private locationService: LocationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Récupérer l'ID depuis l'URL
    this.id = +this.route.snapshot.paramMap.get('id')!;

    // Charger les données existantes de la facture
    this.factureService.getFactureById(this.id).subscribe((data) => {
      this.facture = data;
    });

    // Charger les locations pour la sélection
    this.locationService.getAllLocations().subscribe((data) => {
      this.locations = data;
    });
  }

  onSubmit(): void {
    // Préparer l'objet mis à jour avec une référence à la location
    const updatedFacture = {
      ...this.facture,
      location: { id: this.facture.locationId } // Préparer la location pour l'envoi
    };

    // Envoyer la mise à jour au service
    this.factureService.updateFacture(this.id, updatedFacture).subscribe(() => {
      this.router.navigate(['/factures']); // Redirection après succès
    });
  }

  goBack() {
    this.router.navigate(['/factures']);
  }
}
