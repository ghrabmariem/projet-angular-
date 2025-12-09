/**
 * Client Service
 * Handles all HTTP communications related to clients
 * Provides CRUD operations and data export functionality
 */
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

/**
 * Interface representing a Client object
 * @interface Client
 */
export interface Client {
  id: number;       // Client ID
  nom: string;      // Last name
  prenom: string;   // First name
  email: string;    // Email address
  phone: string;    // Phone number
}

/**
 * Service for managing client data
 * Communicates with the backend API at /api/client
 */
@Injectable({
  providedIn: 'root'
})
export class ClientService {
  private apiUrl = 'http://localhost:8080/api/client';

  /**
   * Constructor - Inject HttpClient
   * @param http - Angular HttpClient for HTTP requests
   */
  constructor(private http: HttpClient) {}

  /**
   * Fetch all clients from the backend
   * @returns Observable<Client[]> - Array of all clients
   */
  getAllClients(): Observable<Client[]> {
    return this.http.get<Client[]>(`${this.apiUrl}/all`);
  }

  /**
   * Fetch a single client by ID
   * @param id - The client ID to fetch
   * @returns Observable<Client> - Single client object
   */
  getClientById(id: number): Observable<Client> {
    return this.http.get<Client>(`${this.apiUrl}/${id}`);
  }

  /**
   * Create a new client
   * @param client - Client object to create
   * @returns Observable<Client> - Created client with ID
   */
  addClient(client: Client): Observable<Client> {
    return this.http.post<Client>(this.apiUrl, client);
  }

  /**
   * Update an existing client
   * @param id - The client ID to update
   * @param client - Updated client object
   * @returns Observable<Client> - Updated client
   */
  updateClient(id: number, client: Client): Observable<Client> {
    return this.http.put<Client>(`${this.apiUrl}/update/${id}`, client);
  }

  /**
   * Delete a client by ID
   * @param id - The client ID to delete
   * @returns Observable<void> - Completion signal
   */
  deleteClient(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/delete/${id}`);
  }

  /**
   * Export all clients to CSV format
   * @returns Observable<Blob> - CSV file as blob
   */
  exportClientsToCsv(): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/export/csv`, { responseType: 'blob' });
  }
}
