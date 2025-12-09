// src/app/components/gestionnaire-list/gestionnaire-list.component.ts
import { Component, OnInit } from '@angular/core';
import { Gestionnaire, GestionnaireService } from '../../services/gestionnaire.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-gestionnaire-list',
  standalone: false,
  templateUrl: './gestionnaires-list.component.html',
  styleUrls: ['./gestionnaires-list.component.scss']
})
export class GestionnaireListComponent implements OnInit {
  gestionnaires: Gestionnaire[] = [];
  filteredGestionnaires: Gestionnaire[] = [];
  searchTerm: string = '';


  constructor(private gestionnaireService: GestionnaireService, private router: Router) {}

  ngOnInit(): void {
    this.loadGestionnaires();
  }

  loadGestionnaires(): void {
    this.gestionnaireService.getAllGestionnaires().subscribe((data: Gestionnaire[]) => {
      this.gestionnaires = data;
      this.filteredGestionnaires = data;
    });
  }

  onSearch(): void {
    if (this.searchTerm) {
      this.filteredGestionnaires = this.gestionnaires.filter(Gestionnaire =>
        Gestionnaire.nom.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    } else {
      this.filteredGestionnaires = this.gestionnaires;
    }
  }

  onAddGestionnaire(): void {
    this.router.navigate(['/Gestionnaires/add']);
  }

  onEditGestionnaire(id: number): void {
    this.router.navigate([`/Gestionnaires/edit/${id}`]);
  }

  deleteGestionnaire(id: number): void {
    this.gestionnaireService.deleteGestionnaire(id).subscribe(() => {
      this.loadGestionnaires();
    });
  }

  exportGestionnaires(): void {
    this.gestionnaireService.exportGestionnairesToCsv().subscribe(blob => {
      const url = window.URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'gestionnaire.csv';
      anchor.click();
    });
}
}
