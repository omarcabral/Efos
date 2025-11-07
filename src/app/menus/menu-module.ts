import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenuComponent } from './menu-component';
import { MaterialModule } from '../material-module';
import { HttpClient } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';
import { ComponentesModule } from '../componentes/componentes-module';




@NgModule({
  declarations: [MenuComponent],
  imports: [
    CommonModule,
    MaterialModule,
    RouterOutlet,
    RouterLinkWithHref,
    ComponentesModule
],
  exports:[MenuComponent]
})
export class MenuModule { }
