import { Component, OnInit } from '@angular/core';
import { SheetService } from '../../services/sheet';

@Component({
  selector: 'app-efos',
  templateUrl: './efos.html',
  styleUrl: './efos.css',
  standalone:false,
})
export class Efos implements OnInit{
  datos: any[] = [];

  constructor(private sheetService: SheetService,){}
  ngOnInit() {
    console.log('object');
    this.sheetService.getDatos().subscribe({
      next: (data) => this.datos = data,
      error: (err) => console.error('Error al obtener datos:', err)
    });

  }
}
