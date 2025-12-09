import { Component } from '@angular/core';
import { Router, ActivatedRoute} from '@angular/router';
import { AssuranceService } from '../../services/assurance.service';
import { VehiculeService } from '../../services/vehicule.service';

@Component({
  selector: 'app-assurance-edit',
  standalone: false,

  templateUrl: './assurances-edit.component.html',
  styleUrl: './assurances-edit.component.scss'
})
export class AssurancesEditComponent {

  assurance: any = {};
  vehicule: any[] = [];
  id!: number;

  constructor(
    private route: ActivatedRoute,
    private assuranceService: AssuranceService,
    private vehiculeService: VehiculeService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Récupérer l'ID depuis l'URL
    this.id = +this.route.snapshot.paramMap.get('id')!;

    // Charger les données existantes de l'assurance
    this.assuranceService.getAssuranceById(this.id).subscribe((data) => {
      this.assurance = data;
    });

    // Charger les rendez-vous pour la sélection
    this.vehiculeService.getAllVehicules().subscribe((data) => {
      this.vehicule = data;
    });
  }

  onSubmit(): void {
    const updatedAssurance = {
      ...this.assurance,
      cout: parseFloat(this.assurance.cout), // Convertir le coût en nombre
      vehicule: { id: this.assurance.vehiculeId } // Préparer l'objet Rendezvous
    };

    this.assuranceService.updateAssurance(this.id, updatedAssurance).subscribe(() => {
      this.router.navigate(['/assurances']); // Redirection après succès
    });
  }

  goBack() {
    this.router.navigate(['/assurances']);
  }

}
