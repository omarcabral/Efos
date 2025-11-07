import { Component, OnInit } from '@angular/core';
import { SheetService } from '../services/sheet';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { map, shareReplay } from 'rxjs/operators';

@Component({
  standalone:false,
  selector: 'app-menu-component',
  templateUrl: './menu-component.html',
  styleUrl: './menu-component.css',
})
export class MenuComponent  {



  constructor( private breakpointObserver: BreakpointObserver) {
    this.breakpointObserver.observe([Breakpoints.Handset])
      .pipe(
        map(result => result.matches),
        shareReplay()
      )
      .subscribe(isHandset => this.isHandset = isHandset);
  }



  isHandset = false;



}
