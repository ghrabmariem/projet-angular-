import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { VehiculeListComponent } from './pages/vehicules-list/vehicules-list.component';
import { ClientListComponent } from './pages/clients-list/clients-list.component';
import { LocationListComponent } from './pages/locations-list/locations-list.component';
import { FactureListComponent } from './pages/factures-list/factures-list.component';
import { GestionnaireListComponent } from './pages/gestionnaires-list/gestionnaires-list.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms'; // Import FormsModule
import { provideHttpClient, withFetch } from '@angular/common/http';
import { AssuranceListComponent } from './pages/assurances-list/assurances-list.component';
import { ClientsAddComponent } from './pages/clients-add/clients-add.component';
import { AssurancesAddComponent } from './pages/assurances-add/assurances-add.component';
import { FacturesAddComponent } from './pages/factures-add/factures-add.component';
import { GestionnairesAddComponent } from './pages/gestionnaires-add/gestionnaires-add.component';
import { LocationsAddComponent } from './pages/locations-add/locations-add.component';
import { VehiculesAddComponent } from './pages/vehicules-add/vehicules-add.component';
import { LocationsEditComponent } from './pages/locations-edit/locations-edit.component';
import { FacturesEditComponent } from './pages/factures-edit/factures-edit.component';
import { NavbarComponent } from './pages/navbar/navbar.component';
import { VehiculesEditComponent } from './pages/vehicules-edit/vehicules-edit.component';
import { AssurancesEditComponent } from './pages/assurances-edit/assurances-edit.component';
import { ClientsEditComponent } from './pages/clients-edit/clients-edit.component';
import { GestionnairesEditComponent } from './pages/gestionnaires-edit/gestionnaires-edit.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { PhoneFormatPipe } from './pipes/phone-format.pipe';
import { CurrencyFormatPipe } from './pipes/currency-format.pipe';
import { TitleCasePipe } from './pipes/title-case.pipe';
import { HighlightDirective } from './directives/highlight.directive';
import { EmailValidatorDirective } from './directives/email-validator.directive';
import { StatCardComponent } from './components/stat-card/stat-card.component';


@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    VehiculeListComponent,
    ClientListComponent,
    LocationListComponent,
    FactureListComponent,
    GestionnaireListComponent,
    AssuranceListComponent,
    ClientsAddComponent,
    AssurancesAddComponent,
    FacturesAddComponent,
    GestionnairesAddComponent,
    LocationsAddComponent,
    VehiculesAddComponent,
    LocationsEditComponent,
    FacturesEditComponent,
    VehiculesEditComponent,
    AssurancesEditComponent,
    ClientsEditComponent,
    GestionnairesEditComponent,
    DashboardComponent,
    // Custom Pipes
    PhoneFormatPipe,
    CurrencyFormatPipe,
    TitleCasePipe,
    // Custom Directives
    HighlightDirective,
    EmailValidatorDirective,
    // Nested Components
    StatCardComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    FormsModule // <-- Add FormsModule here
  ],
  providers: [
    provideClientHydration(),
    provideHttpClient(withFetch()) // Configure HttpClient with fetch API
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
