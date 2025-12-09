import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
export interface OverallStatistics {
  totalVehicles: number;
  totalClients: number;
  totalIncome: number;
}
export interface VehiculeDTO {
  id: number;
  marque: string;
  model: string;
  rentCount: number;
}

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  private apiUrl = 'http://localhost:8080/dashboard'; // Your backend URL

  constructor(private http: HttpClient) { }

  getOverallStatistics(): Observable<OverallStatistics> {
    return this.http.get<OverallStatistics>(`${this.apiUrl}/overall`);
  }

  getMostRentedVehicles(): Observable<VehiculeDTO[]> {
    return this.http.get<VehiculeDTO[]>(`${this.apiUrl}/most-rented`);
  }
}
