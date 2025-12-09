/**
 * Dashboard Component
 * Displays overall statistics and most rented vehicles
 * Uses nested StatCardComponent for displaying statistics
 * Uses custom pipes: titleCase, currencyFormat
 * Uses custom directives: appHighlight
 */
import { Component, OnInit } from '@angular/core';
import { DashboardService, OverallStatistics, VehiculeDTO } from '../../services/dashboard.service';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  /**
   * Overall statistics data (vehicles, clients, income)
   */
  overallStatistics: OverallStatistics = {
    totalVehicles: 0,
    totalClients: 0,
    totalIncome: 0
  };

  /**
   * List of most rented vehicles
   */
  mostRentedVehicles: VehiculeDTO[] = [];

  /**
   * Constructor - Inject DashboardService
   * @param dashboardService - Service to fetch dashboard data
   */
  constructor(private dashboardService: DashboardService) { }

  /**
   * Component initialization - Fetch dashboard data
   * Subscribes to two observables:
   * - getOverallStatistics(): Fetches total vehicles, clients, and income
   * - getMostRentedVehicles(): Fetches top rented vehicles
   */
  ngOnInit(): void {
    // Fetch overall statistics
    this.dashboardService.getOverallStatistics().subscribe(data => {
      this.overallStatistics = data;
    });

    // Fetch most rented vehicles
    this.dashboardService.getMostRentedVehicles().subscribe(data => {
      this.mostRentedVehicles = data;
    });
  }
}

