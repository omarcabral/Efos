import { Component } from '@angular/core';
import { SheetService } from '../../services/sheet';

@Component({
  selector: 'app-busqueda-avanzada',
  templateUrl: './busqueda-avanzada.html',
  styleUrl: './busqueda-avanzada.css',
  standalone:false,
})
export class BusquedaAvanzada {
  resultados: any[] = [];
  termino = '';

  constructor(private busquedaService: SheetService) {}

  buscar() {
    if (!this.termino.trim()) {
      // Si está vacío, muestra todos los datos
      this.busquedaService.getDatos().subscribe(data => this.resultados = data);
    } else {
      this.busquedaService.buscar(this.termino).subscribe(data => this.resultados = data);
    }
  }

  ngOnInit() {
    this.buscar(); // Carga inicial
  }
}
