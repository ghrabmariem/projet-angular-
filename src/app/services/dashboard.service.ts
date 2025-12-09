/**
 * Dashboard Service
 * Provides dashboard-specific data (statistics and analytics)
 * Handles HTTP requests to fetch overall statistics and vehicle rental data
 */
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";

/**
 * Interface for overall statistics
 * @interface OverallStatistics
 */
export interface OverallStatistics {
  totalVehicles: number;    // Total number of vehicles in system
  totalClients: number;     // Total number of clients
  totalIncome: number;      // Total income from all rentals
}

/**
 * Interface for vehicle rental data transfer object
 * @interface VehiculeDTO
 */
export interface VehiculeDTO {
  id: number;               // Vehicle ID
  marque: string;           // Vehicle brand/make
  model: string;            // Vehicle model
  rentCount: number;        // Number of times rented
}

/**
 * Service for dashboard data management
 * Communicates with the backend /dashboard endpoint
 */
@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  private apiUrl = 'http://localhost:8080/dashboard';

  /**
   * Constructor - Inject HttpClient
   * @param http - Angular HttpClient for HTTP requests
   */
  constructor(private http: HttpClient) { }

  /**
   * Fetch overall statistics from the backend
   * @returns Observable<OverallStatistics> - Overall statistics object
   */
  getOverallStatistics(): Observable<OverallStatistics> {
    return this.http.get<OverallStatistics>(`${this.apiUrl}/overall`);
  }

  /**
   * Fetch most rented vehicles from the backend
   * @returns Observable<VehiculeDTO[]> - Array of most rented vehicles
   */
  getMostRentedVehicles(): Observable<VehiculeDTO[]> {
    return this.http.get<VehiculeDTO[]>(`${this.apiUrl}/most-rented`);
  }
}
