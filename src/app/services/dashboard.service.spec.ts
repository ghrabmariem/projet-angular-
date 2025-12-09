import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { DashboardService, OverallStatistics, VehiculeDTO } from './dashboard.service';

describe('DashboardService', () => {
  let service: DashboardService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [DashboardService]
    });
    service = TestBed.inject(DashboardService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  /**
   * Test: Service should be created
   */
  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  /**
   * Test: getOverallStatistics should fetch statistics
   */
  it('should fetch overall statistics', () => {
    const mockStats: OverallStatistics = {
      totalVehicles: 10,
      totalClients: 15,
      totalIncome: 50000
    };

    service.getOverallStatistics().subscribe(stats => {
      expect(stats).toEqual(mockStats);
      expect(stats.totalVehicles).toBe(10);
      expect(stats.totalClients).toBe(15);
      expect(stats.totalIncome).toBe(50000);
    });

    const req = httpMock.expectOne('http://localhost:8080/dashboard/overall');
    expect(req.request.method).toBe('GET');
    req.flush(mockStats);
  });

  /**
   * Test: getMostRentedVehicles should fetch vehicles list
   */
  it('should fetch most rented vehicles', () => {
    const mockVehicles: VehiculeDTO[] = [
      { id: 1, marque: 'Mercedes', model: 'CLA', rentCount: 15 },
      { id: 2, marque: 'BMW', model: 'X5', rentCount: 12 }
    ];

    service.getMostRentedVehicles().subscribe(vehicles => {
      expect(vehicles.length).toBe(2);
      expect(vehicles[0].marque).toBe('Mercedes');
      expect(vehicles[1].rentCount).toBe(12);
    });

    const req = httpMock.expectOne('http://localhost:8080/dashboard/most-rented');
    expect(req.request.method).toBe('GET');
    req.flush(mockVehicles);
  });
});
