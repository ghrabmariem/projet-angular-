import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ClientService, Client } from './client.service';

describe('ClientService', () => {
  let service: ClientService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ClientService]
    });
    service = TestBed.inject(ClientService);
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
   * Test: getAllClients should fetch all clients
   */
  it('should fetch all clients', () => {
    const mockClients: Client[] = [
      { id: 1, nom: 'Riguene', prenom: 'Islem', email: 'islem@test.com', phone: '20348701' },
      { id: 2, nom: 'Test', prenom: 'User', email: 'test@test.com', phone: '20348702' }
    ];

    service.getAllClients().subscribe(clients => {
      expect(clients.length).toBe(2);
      expect(clients[0].nom).toBe('Riguene');
    });

    const req = httpMock.expectOne('http://localhost:8080/api/client/all');
    expect(req.request.method).toBe('GET');
    req.flush(mockClients);
  });

  /**
   * Test: getClientById should fetch single client
   */
  it('should fetch client by ID', () => {
    const mockClient: Client = {
      id: 1,
      nom: 'Riguene',
      prenom: 'Islem',
      email: 'islem@test.com',
      phone: '20348701'
    };

    service.getClientById(1).subscribe(client => {
      expect(client.id).toBe(1);
      expect(client.email).toBe('islem@test.com');
    });

    const req = httpMock.expectOne('http://localhost:8080/api/client/1');
    expect(req.request.method).toBe('GET');
    req.flush(mockClient);
  });

  /**
   * Test: addClient should POST new client
   */
  it('should add a new client', () => {
    const newClient: Client = {
      id: 3,
      nom: 'NewUser',
      prenom: 'Test',
      email: 'newuser@test.com',
      phone: '20348703'
    };

    service.addClient(newClient).subscribe(client => {
      expect(client.id).toBe(3);
      expect(client.nom).toBe('NewUser');
    });

    const req = httpMock.expectOne('http://localhost:8080/api/client');
    expect(req.request.method).toBe('POST');
    req.flush(newClient);
  });
});
