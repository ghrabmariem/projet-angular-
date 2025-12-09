import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";

export interface Vehicule {
  id: number;  // id peut être optionnel lors de la création
  marque: string;
  model: string;
  immat: string;
  gestionnaire: any; // Gestionnaire ID pour liaison avec le gestionnaire
}

@Injectable({
  providedIn: 'root'
})
export class VehiculeService {
  private apiUrl = 'http://localhost:8080/api/vehicule';

  constructor(private http: HttpClient) { }

  getAllVehicules() {
    return this.http.get<any[]>(`${this.apiUrl}/all`, { headers: { 'Accept': 'application/json' } });

  }

  addVehicule(vehicule: Vehicule): Observable<any> {
    return this.http.post(this.apiUrl, {...vehicule});
  }

  getVehiculeById(id: number) {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  updateVehicule(id: number, Vehicule: any) {
    return this.http.put<any>(`${this.apiUrl}/update/${id}`, Vehicule);
  }

  deleteVehicule(id: number) {
    return this.http.delete(`${this.apiUrl}/delete/${id}`);
  }


  exportVehiculsToCsv(): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/export/csv`, { responseType: 'blob' });
  }
}


