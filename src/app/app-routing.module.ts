// src/app/app-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { VehiculeListComponent } from './pages/vehicules-list/vehicules-list.component';
import { LocationListComponent } from './pages/locations-list/locations-list.component';
import { GestionnaireListComponent } from './pages/gestionnaires-list/gestionnaires-list.component';
import { FactureListComponent } from './pages/factures-list/factures-list.component';
import { AssuranceListComponent } from './pages/assurances-list/assurances-list.component';
import { ClientListComponent } from './pages/clients-list/clients-list.component';
import { ClientsAddComponent } from './pages/clients-add/clients-add.component';
import { GestionnairesAddComponent } from './pages/gestionnaires-add/gestionnaires-add.component';
import { VehiculesAddComponent } from './pages/vehicules-add/vehicules-add.component';
import { FacturesAddComponent } from './pages/factures-add/factures-add.component';
import { FacturesEditComponent } from './pages/factures-edit/factures-edit.component';
import { VehiculesEditComponent } from './pages/vehicules-edit/vehicules-edit.component';
import { AssurancesEditComponent } from './pages/assurances-edit/assurances-edit.component';
import { AssurancesAddComponent } from './pages/assurances-add/assurances-add.component';
import { LocationsAddComponent } from './pages/locations-add/locations-add.component';
import { LocationsEditComponent } from './pages/locations-edit/locations-edit.component';
import { ClientsEditComponent } from './pages/clients-edit/clients-edit.component';
import { GestionnairesEditComponent } from './pages/gestionnaires-edit/gestionnaires-edit.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';

const routes: Routes = [
  { path: 'vehicules', component: VehiculeListComponent },
  { path: 'vehicules/add', component: VehiculesAddComponent },
  { path: 'vehicules/edit/:id', component: VehiculesEditComponent }, // Add route for Vehicule

  { path: 'locations', component: LocationListComponent },
  { path: 'locations/add', component: LocationsAddComponent },
  { path: 'locations/edit/:id', component: LocationsEditComponent }, // Add route for Location

  { path: 'gestionnaires', component: GestionnaireListComponent },
  { path: 'Gestionnaires/add', component: GestionnairesAddComponent },
  { path: 'Gestionnaires/edit/:id', component: GestionnairesEditComponent },

  { path: 'factures', component: FactureListComponent },
  { path: 'factures/add', component: FacturesAddComponent },
  { path: 'factures/edit/:id', component: FacturesEditComponent },

  { path: 'assurances', component: AssuranceListComponent },
  { path: 'assurances/add', component: AssurancesAddComponent },
  { path: 'assurances/edit/:id', component: AssurancesEditComponent },

  {path: 'clients', component: ClientListComponent },
  {path: 'clients/add', component: ClientsAddComponent },
  {path: 'clients/edit/:id', component: ClientsEditComponent },

  {path: 'dashboard', component: DashboardComponent },


  { path: '', redirectTo: '/vehicules', pathMatch: 'full' } // Redirect to vehicule list by default
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
