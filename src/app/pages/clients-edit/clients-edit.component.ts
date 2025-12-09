import { Component, OnInit } from '@angular/core';
import { Client, ClientService } from '../../services/client.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-client-edit',
  standalone: false,
  templateUrl: './clients-edit.component.html',
  styleUrl: './clients-edit.component.scss'
})
export class ClientsEditComponent implements OnInit {
  client: Client = { id: 0, nom: '', prenom: '', email: '', phone: '' };
  clients: any[] = [];
  isEditMode: boolean = true; // Mode édition

  constructor(
    private clientService: ClientService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    const clientId = +this.route.snapshot.paramMap.get('id')!;
    if (clientId) {
      this.loadClient(clientId);
    }
  }

  // Charger un client pour modification
  loadClient(id: number) {
    this.clientService.getClientById(id).subscribe((client) => {
      this.client = client;
    });
  }

  onSubmit() {
    if (!this.client.id) {
      console.error('ID du client est manquant ou invalide');
      alert('Impossible de modifier le client. L\'ID est manquant.');
      return;
    }

    console.log('Objet client avant mise à jour:', this.client);

    this.clientService.updateClient(this.client.id, this.client).subscribe({
      next: () => {
        console.log('Client mis à jour avec succès, ID:', this.client.id);
        this.router.navigate(['/clients']); // Naviguer après mise à jour
      },
      error: (err) => {
        console.error('Erreur lors de la modification du client (ID ' + this.client.id + ') : ', err);
      }
    });
  }

  goBack() {
    this.router.navigate(['/clients']);
  }
}
