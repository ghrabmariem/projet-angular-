import { Component, OnInit } from '@angular/core';
import { ClientService } from '../../services/client.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-client-add',
  standalone: false,
  templateUrl: './clients-add.component.html',
  styleUrls: ['./clients-add.component.scss']
})
export class ClientsAddComponent implements OnInit {
  client: any = { nom: '', prenom: '', email: '', phone: '' };

  constructor(
    private clientService: ClientService,
    private router: Router
  ) { }

  ngOnInit() { }

  // Soumettre le formulaire
  onSubmit() {
    const newClient = { ...this.client };

    this.clientService.addClient(newClient).subscribe({
      next: () => {
        this.router.navigate(['/clients']);
      },
      error: (err) => {
        console.error('Erreur lors de l\'ajout du client : ', err);
      }
    });
  }

  goBack() {
    this.router.navigate(['/clients']);
  }
}
