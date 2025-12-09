// src/app/components/Location-list/Location-list.component.ts
import { Component, OnInit } from '@angular/core';
import { Location, LocationService } from '../../services/location.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-Location-list',
  standalone: false,
  templateUrl: './locations-list.component.html',
  styleUrls: ['./locations-list.component.scss']
})
export class LocationListComponent implements OnInit {
  locations: Location[] = [];
  filteredLocations: Location[] = [];
  searchTerm: string = '';

  constructor(private locationService: LocationService, private router: Router) {}

  ngOnInit(): void {
    this.loadLocations();
  }

  loadLocations(): void {
    this.locationService.getAllLocations().subscribe((data: Location[]) => {
      this.locations = data;
      this.filteredLocations = data;
    });
  }

  onSearch(): void {
    if (this.searchTerm) {
      this.filteredLocations = this.locations.filter(location =>
        location.dateLoc.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    } else {
      this.filteredLocations = this.locations;
    }
  }

  onAddLocation(): void {
    this.router.navigate(['/locations/add']);
  }

  onEditLocation(id: number): void {
    this.router.navigate([`/locations/edit/${id}`]);
  }

  deleteLocation(id: number): void {
    this.locationService.deleteLocation(id).subscribe(() => {
      this.loadLocations();
    });
  }

  exportLocations(): void {
    this.locationService.exportLocationsToCsv().subscribe(blob => {
      const url = window.URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'locations.csv';
      anchor.click();
    });
  }
}
