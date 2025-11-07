import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'mapKeys'
})
export class MapKeysPipe implements PipeTransform {
  transform(value: any[]): string[] {
    return value.map(v => v.key);
  }
}
