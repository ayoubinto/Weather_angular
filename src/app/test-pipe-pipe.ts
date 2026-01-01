import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'testPipe'
})
export class TestPipePipe implements PipeTransform {

  transform(value : number | string ,mode :'calc' | 'count' | 'invers' | 'add' = 'calc'): number | string{
    if(mode==="count" && typeof value === "string"){
      return value.length;
    }
    if(mode==="calc" && typeof value == "number"){
      return (value + 2) * 5
    }
    if(mode==="invers" && typeof value == "string"){
      return value.split('').reverse().join('');
    }
    if(mode==="add" && typeof value == "string"){
      return value
        .split('')
        .filter(c => !isNaN(Number(c)))
        .reduce((s, n) => s + Number(n), 0);
    }
    return 0;
  }
}