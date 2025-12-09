// src/app/components/vehicule-list/vehicule-list.component.ts
import { Component, OnInit } from '@angular/core';
import { Vehicule, VehiculeService } from '../../services/vehicule.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-vehicule-list',
  standalone: false,
  templateUrl: './vehicules-list.component.html',
  styleUrls: ['./vehicules-list.component.scss']
})
export class VehiculeListComponent implements OnInit {
  vehicules: Vehicule[] = [];
  filteredVehicules: Vehicule[] = [];
  searchTerm: string = '';

  constructor(private vehiculeService: VehiculeService, private router: Router) {}

  ngOnInit(): void {
    this.loadVehicules();
  }

  loadVehicules(): void {
    this.vehiculeService.getAllVehicules().subscribe((data: Vehicule[]) => {
      this.vehicules = data;
      this.filteredVehicules = data;
    });
  }

  onSearch(): void {
    if (this.searchTerm) {
      this.filteredVehicules = this.vehicules.filter(vehicule =>
        vehicule.marque.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    } else {
      this.filteredVehicules = this.vehicules;
    }
  }

  onAddVehicule(): void {
    this.router.navigate(['/vehicules/add']);
  }

  onEditVehicule(id: number): void {
    this.router.navigate([`/vehicules/edit/${id}`]);
  }

  deleteVehicule(id: number): void {
    this.vehiculeService.deleteVehicule(id).subscribe(() => {
      this.loadVehicules();
    });
  }

  exportVehicules(): void {
    this.vehiculeService.exportVehiculsToCsv().subscribe(blob => {
      const url = window.URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'vehicules.csv';
      anchor.click();
    });
  }
}
