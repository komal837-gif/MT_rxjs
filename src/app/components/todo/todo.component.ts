import { Component, OnInit } from '@angular/core';
import { Itodo } from 'src/app/models/todo';
import { TodoService } from 'src/app/services/todo.service';

@Component({
  selector: 'app-todo',
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.scss']
})
export class TodoComponent implements OnInit {

  todosArr:Array<Itodo> = []
  CompletedTodo:Array<Itodo> = []
  NotCompleted:Array<Itodo> = []
  constructor(private _todoService:TodoService) { }

  ngOnInit(): void {

    this._todoService.fetchTodos().subscribe(todo=>{
      this.todosArr = todo
    })

    this._todoService.CompTodos$.subscribe(todo=>{
      this.CompletedTodo = todo
    })

    this._todoService.notCompleted$.subscribe(todo=>{
      this.NotCompleted = todo
    })
    
  }

}
