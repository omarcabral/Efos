import { Routes } from '@angular/router';
import { Efos } from './componentes/efos/efos';
import { BusquedaAvanzada } from './componentes/busqueda-avanzada/busqueda-avanzada';

export const routes: Routes = [
  {path:'efos', component:Efos},
  {path:'busquedaAvanzada', component:BusquedaAvanzada},


];

