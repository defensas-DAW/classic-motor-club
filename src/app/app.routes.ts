import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Catalog } from './pages/catalog/catalog';
import { VehicleDetail } from './pages/vehicle-detail/vehicle-detail';
import { Itinerary } from './pages/itinerary/itinerary';
import { Registration } from './pages/registration/registration';
import { StyleGuide } from './pages/style-guide/style-guide';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'catalogo', component: Catalog },
  { path: 'vehiculo/:id', component: VehicleDetail },
  { path: 'itinerario', component: Itinerary },
  { path: 'inscripcion', component: Registration },
  { path: 'guia-estilo', component: StyleGuide },
  { path: '**', redirectTo: ''}
];
