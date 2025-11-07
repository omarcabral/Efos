import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SheetService {

  private sheetUrl = 'https://opensheet.elk.sh/1dOU2RW7kALytUXoetIsnWgk-JtDya-kO2ItlkaWgMd0/Listado';

  constructor(private http: HttpClient) { }

  getDatos(): Observable<any[]> {
    return this.http.get<any[]>(this.sheetUrl);
  }

   /**
   * Filtra los datos por texto de búsqueda (ej: nombre, ciudad, etc.)
   * @param termino Texto a buscar
   * @param campo (opcional) Campo específico donde buscar
   */
  buscar(termino: string, campo?: string): Observable<any[]> {
    return this.getDatos().pipe(
      map(datos => {
        const texto = termino.toLowerCase().trim();

        return datos.filter(item => {
          if (campo) {
            // Si se especifica un campo, busca solo en él
            return item[campo]?.toLowerCase().includes(texto);
          } else {
            // Si no, busca en todos los campos
            return Object.values(item)
              .some(valor => valor?.toString().toLowerCase().includes(texto));
          }
        });
      })
    );
  }
}
