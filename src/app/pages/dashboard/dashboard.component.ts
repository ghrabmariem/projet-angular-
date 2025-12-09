import { Component, OnInit } from '@angular/core';
import { DashboardService, OverallStatistics, VehiculeDTO } from '../../services/dashboard.service';

@Component({
  selector: 'app-dashboard',
  standalone:false,
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  overallStatistics: OverallStatistics = {
    totalVehicles: 0,
    totalClients: 0,
    totalIncome: 0
  };
  mostRentedVehicles: VehiculeDTO[] = [];

  constructor(private dashboardService: DashboardService) { }

  ngOnInit(): void {
    this.dashboardService.getOverallStatistics().subscribe(data => {
      this.overallStatistics = data;
    });

    this.dashboardService.getMostRentedVehicles().subscribe(data => {
      this.mostRentedVehicles = data;
    });
  }
}

