// src/app/components/assurance-list/assurance-list.component.ts
import { Component, OnInit } from '@angular/core';
import { Assurance, AssuranceService } from '../../services/assurance.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-assurance-list',
  standalone: false,
  templateUrl: './assurances-list.component.html',
  styleUrls: ['./assurances-list.component.scss']
})
export class AssuranceListComponent implements OnInit {
  assurances: Assurance[] = [];
  filteredAssurances: Assurance[] = [];
  searchTerm: string = '';

  constructor(private assuranceService: AssuranceService, private router: Router) {}

  ngOnInit(): void {
    this.loadAssurances();
  }

  loadAssurances(): void {
    this.assuranceService.getAllAssurances().subscribe((data: Assurance[]) => {
      this.assurances = data;
      this.filteredAssurances = data;
    });
  }

  onSearch(): void {
    if (this.searchTerm) {
      this.filteredAssurances = this.assurances.filter(assurance =>
        assurance.type.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    } else {
      this.filteredAssurances = this.assurances;
    }
  }

  onAddAssurance(): void {
    this.router.navigate(['/assurances/add']);
  }

  onEditAssurance(id: number): void {
    this.router.navigate([`/assurances/edit/${id}`]);
  }

  deleteAssurance(id: number): void {
    if (confirm('Are you sure you want to delete this assurance?')) {
      this.assuranceService.deleteAssurance(id).subscribe(() => {
        this.loadAssurances();
      });
    }
  }

  exportAssurances(): void {
    this.assuranceService.exportAssurancesToCsv().subscribe(blob => {
      const url = window.URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'assurance.csv';
      anchor.click();
    });
}
}
