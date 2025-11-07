import { MenuModule } from './menus/menu-module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModule } from './material-module';



@NgModule({
  declarations: [],
  imports: [
    MaterialModule,
    MenuModule,
    CommonModule
  ]
})
export class AppModule { }
