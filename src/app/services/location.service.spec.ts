import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { LocationService } from './location.service';

describe('LocationService', () => {
  let service: LocationService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [LocationService]
    });
    service = TestBed.inject(LocationService);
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
   * Test: getAllLocations should fetch all locations from API
   */
  it('should fetch all locations', () => {
    const mockLocations = [
      {
        id: 1,
        dateLoc: '2025-12-10',
        dateRetour: '2025-12-20',
        prix: 1500,
        client: { id: 1, nom: 'Test', prenom: 'User', email: 'test@test.com', phone: '20348701' },
        vehicule: { id: 1, marque: 'Mercedes', model: 'CLA', immat: '222TUN6000', gestionnaire: null }
      }
    ];

    service.getAllLocations().subscribe(locations => {
      expect(locations.length).toBe(1);
      expect(locations[0].id).toBe(1);
      expect(locations[0].prix).toBe(1500);
    });

    const req = httpMock.expectOne('http://localhost:8080/api/location/all');
    expect(req.request.method).toBe('GET');
    req.flush(mockLocations);
  });

  /**
   * Test: getLocationById should fetch a single location by ID
   */
  it('should fetch location by ID', () => {
    const mockLocation = {
      id: 1,
      dateLoc: '2025-12-10',
      dateRetour: '2025-12-20',
      prix: 1500,
      client: { id: 1, nom: 'Test', prenom: 'User', email: 'test@test.com', phone: '20348701' },
      vehicule: { id: 1, marque: 'Mercedes', model: 'CLA', immat: '222TUN6000', gestionnaire: null }
    };

    service.getLocationById(1).subscribe(location => {
      expect(location.id).toBe(1);
      expect(location.prix).toBe(1500);
    });

    const req = httpMock.expectOne('http://localhost:8080/api/location/1');
    expect(req.request.method).toBe('GET');
    req.flush(mockLocation);
  });

  /**
   * Test: addLocation should POST a new location
   */
  it('should add a new location', () => {
    const newLocation = {
      id: 2,
      dateLoc: '2025-12-15',
      dateRetour: '2025-12-25',
      prix: 2000,
      client: { id: 2, nom: 'Test2', prenom: 'User2', email: 'test2@test.com', phone: '20348702' },
      vehicule: { id: 2, marque: 'BMW', model: 'X5', immat: '333TUN6000', gestionnaire: null }
    };

    service.addLocation(newLocation).subscribe(location => {
      expect(location.id).toBe(2);
      expect(location.prix).toBe(2000);
    });

    const req = httpMock.expectOne('http://localhost:8080/api/location');
    expect(req.request.method).toBe('POST');
    req.flush(newLocation);
  });

  /**
   * Test: deleteLocation should DELETE a location
   */
  it('should delete a location', () => {
    service.deleteLocation(1).subscribe(response => {
      expect(response).toBeNull();
    });

    const req = httpMock.expectOne('http://localhost:8080/api/location/delete/1');
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });

  /**
   * Test: exportLocationsToCsv should return a blob
   */
  it('should export locations to CSV', () => {
    service.exportLocationsToCsv().subscribe(blob => {
      expect(blob instanceof Blob).toBeTruthy();
    });

    const req = httpMock.expectOne('http://localhost:8080/api/location/export/csv');
    expect(req.request.method).toBe('GET');
    req.flush(new Blob(['id,dateLoc,prix']));
  });
});
