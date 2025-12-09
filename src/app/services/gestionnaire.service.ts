// src/app/services/gestionnaire.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Gestionnaire {
  id: number;
  nom: string;
  prenom: string;
  contact: string;
}

@Injectable({
  providedIn: 'root',
})
export class GestionnaireService {
  private apiUrl = 'http://localhost:8080/api/gestionnaire';

  constructor(private http: HttpClient) {}


  getAllGestionnaires(): Observable<Gestionnaire[]> {
    return this.http.get<Gestionnaire[]>(`${this.apiUrl}/all`);
  }

  getGestionnaireById(id: number): Observable<Gestionnaire> {
    return this.http.get<Gestionnaire>(`${this.apiUrl}/${id}`);
  }

  addGestionnaire(Gestionnaire: Gestionnaire): Observable<Gestionnaire> {
    return this.http.post<Gestionnaire>(this.apiUrl, Gestionnaire);
  }

  updateGestionnaire(id: number, Gestionnaire: Gestionnaire): Observable<Gestionnaire> {
    return this.http.put<Gestionnaire>(`${this.apiUrl}/update/${id}`, Gestionnaire);
  }

  deleteGestionnaire(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/delete/${id}`);
  }

  exportGestionnairesToCsv(): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/export/csv`, { responseType: 'blob' });
  }

}
