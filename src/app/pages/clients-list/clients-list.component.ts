import { Component, OnInit } from '@angular/core';
import { Client, ClientService } from '../../services/client.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-client-list',
  standalone:false,
  templateUrl: './clients-list.component.html',
  styleUrls: ['./clients-list.component.scss']
})
export class ClientListComponent implements OnInit {
  clients: Client[] = [];
  filteredClients: Client[] = [];
  searchTerm: string = '';


  constructor(private clientService: ClientService, private router: Router) {}

  ngOnInit(): void {
    this.loadClients();
  }

  loadClients(): void {
    this.clientService.getAllClients().subscribe((data: Client[]) => {
      this.clients = data;
      this.filteredClients = data;
    });
  }

  onSearch(): void {
    if (this.searchTerm) {
      this.filteredClients = this.clients.filter(client =>
        client.nom.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    } else {
      this.filteredClients = this.clients;
    }
  }

  onAddClient(): void {
    this.router.navigate(['/clients/add']);
  }

  onEditClient(id: number): void {
    this.router.navigate([`/clients/edit/${id}`]);
  }

  deleteClient(id: number): void {
    this.clientService.deleteClient(id).subscribe(() => {
      this.loadClients();
    });
  }

  exportClients(): void {
    this.clientService.exportClientsToCsv().subscribe(blob => {
      const url = window.URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'clients.csv';
      anchor.click();
    });
  }

}
