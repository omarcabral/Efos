import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BusquedaAvanzada } from './busqueda-avanzada/busqueda-avanzada';
import { Efos } from './efos/efos';
import { MaterialModule } from '../material-module';
import { FormsModule } from '@angular/forms';
import { MapKeysPipe } from '../pipes/map-keys-pipe';



@NgModule({
  declarations: [BusquedaAvanzada, Efos],
  imports: [
    CommonModule,
    MaterialModule,
    FormsModule,
    MapKeysPipe
  ],
  exports:[
    BusquedaAvanzada, Efos
  ]
})
export class ComponentesModule { }
