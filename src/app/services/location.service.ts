/**
 * Location Service
 * Handles all HTTP communications related to locations (rentals)
 * Provides CRUD operations and data export functionality
 */
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

/**
 * Interface representing a Location object
 * @interface Location
 */
export interface Location {
  id: number;
  dateLoc: string;        // Rental date
  dateRetour: string;     // Return date
  prix: number;           // Price
  client: any;            // Associated client object
  vehicule: any;          // Associated vehicle object
}

/**
 * Service for managing location data
 * Communicates with the backend API at /api/location
 */
@Injectable({
  providedIn: 'root'
})
export class LocationService {
  private apiUrl = 'http://localhost:8080/api/location';

  constructor(private http: HttpClient) {}

  /**
   * Fetch all locations from the backend
   * @returns Observable<Location[]> - Array of all locations
   */
  getAllLocations(): Observable<Location[]> {
    return this.http.get<Location[]>(`${this.apiUrl}/all`);
  }

  /**
   * Fetch a single location by ID
   * @param id - The location ID to fetch
   * @returns Observable<Location> - Single location object
   */
  getLocationById(id: number): Observable<Location> {
    return this.http.get<Location>(`${this.apiUrl}/${id}`);
  }

  /**
   * Create a new location
   * @param location - Location object to create
   * @returns Observable<Location> - Created location with ID
   */
  addLocation(location: Location): Observable<Location> {
    return this.http.post<Location>(this.apiUrl, location);
  }

  /**
   * Update an existing location
   * @param id - The location ID to update
   * @param location - Updated location object
   * @returns Observable<Location> - Updated location
   */
  updateLocation(id: number, location: Location): Observable<Location> {
    return this.http.put<Location>(`${this.apiUrl}/update/${id}`, location);
  }

  /**
   * Delete a location by ID
   * @param id - The location ID to delete
   * @returns Observable<void> - Completion signal
   */
  deleteLocation(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/delete/${id}`);
  }

  /**
   * Export all locations to CSV format
   * @returns Observable<Blob> - CSV file as blob
   */
  exportLocationsToCsv(): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/export/csv`, { responseType: 'blob' });
  }
}

