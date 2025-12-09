import { Component, OnInit } from '@angular/core';
import { Facture, FactureService } from '../../services/facture.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-facture-list',
  standalone: false,
  templateUrl: './factures-list.component.html',
  styleUrls: ['./factures-list.component.scss']
})
export class FactureListComponent implements OnInit {
  listFactures: Facture[] = [];
  filteredFactures: Facture[] = [];
  searchTerm: string = '';

  constructor(private factureService: FactureService, private router: Router) { }

  ngOnInit(): void {
    this.loadListFactures();
  }

  loadListFactures() {
    this.factureService.getAllFactures().subscribe(
      (data: Facture[]) => {
        this.listFactures = data;
        this.filteredFactures = data;
      }
    );
  }

  onSearch() {
    if (this.searchTerm) {
      this.filteredFactures = this.listFactures.filter(facture =>
        facture.idFact.toString().includes(this.searchTerm) ||
        facture.location.id.toString().includes(this.searchTerm)
      );
    } else {
      this.filteredFactures = this.listFactures;
    }
  }

  onAddFacture() {
    this.router.navigate(['/factures/add']);
  }

  onEditFacture(id: number) {
    this.router.navigate([`/factures/edit/${id}`]);
  }

  deleteFacture(id: number) {
    this.factureService.deleteFacture(id).subscribe(() => {
      console.log('Facture supprimée avec succès');
      this.loadListFactures();
    });
  }

  /*exportFactures(): void {
    this.factureService.exportFacturesToCsv().subscribe(blob => {
      const url = window.URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'factures.csv';
      anchor.click();
    });
}*/
}
