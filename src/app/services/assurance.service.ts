import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Assurance {
  id: number;
  details: string;
  type: string;
  cout: number;
}

@Injectable({
  providedIn: 'root',
})
export class AssuranceService {
  private apiUrl = 'http://localhost:8080/api/assurance'; // Endpoint de l'API

  constructor(private http: HttpClient) {}

  // Récupérer toutes les assurances
  getAllAssurances(): Observable<Assurance[]> {
    return this.http.get<Assurance[]>(`${this.apiUrl}/all`);
  }

  // Récupérer une assurance par ID
  getAssuranceById(id: number): Observable<Assurance> {
    return this.http.get<Assurance>(`${this.apiUrl}/${id}`);
  }

  // Ajouter une assurance
  OnAddAssurance(assurance: Assurance): Observable<Assurance> {
    return this.http.post<Assurance>(this.apiUrl, assurance);
  }

  // Mettre à jour une assurance
  updateAssurance(id: number, assurance: Assurance): Observable<Assurance> {
    return this.http.put<Assurance>(`${this.apiUrl}/update/${id}`, assurance);
  }

  // Supprimer une assurance
  deleteAssurance(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/delete/${id}`);
  }

  // Exporter les assurances en CSV
  exportAssurancesToCsv(): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/export/csv`, { responseType: 'blob' });
  }
}
