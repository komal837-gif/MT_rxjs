import { Injectable } from '@angular/core';
import { filter, map, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OfService {

  Numbers$: Observable<number> = of(1,2,3,4,5,6,7,8,9,10)
  Strings$: Observable<string> = of('komal','Dhanshree','Varsha','Pranoti')
  
  constructor() { }

  EvenNum$ = this.Numbers$.pipe(
    filter(num=>num%2 === 0)
  )

  OddNum$= this.Numbers$.pipe(
    filter(num=>num % 2 !== 0)
  ) 

  string$ = this.Strings$.pipe(
      filter(name=>name.includes('a'))
  )


}
