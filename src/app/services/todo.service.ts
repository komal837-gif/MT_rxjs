import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { filter, map, Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Itodo } from '../models/todo';

@Injectable({
  providedIn: 'root'
})
export class TodoService {

  BASE_URL = environment.BASE_URL
  TODO_URL = `${this.BASE_URL}/todos`

  constructor(private _http:HttpClient) { }

  fetchTodos():Observable<Itodo[]>{
    return this._http.get<Itodo[]>(this.TODO_URL)
  }

  CompTodos$ = this.fetchTodos().pipe(
    map(arr=>arr.filter(todo=>todo.completed))
  )

  notCompleted$ = this.fetchTodos().pipe(
    map(arr=>arr.filter(todo=> !todo.completed))
  )
  
}
