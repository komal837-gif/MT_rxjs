import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserNameService {
 private userNameSub$:Subject<string> = new Subject<string>()
 public userNameSubObj:Observable<string> = this.userNameSub$.asObservable()

  constructor() { }

  getName(name:string){
    this.userNameSub$.next(name)
  }
}
