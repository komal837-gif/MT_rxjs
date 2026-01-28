import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Ipost } from 'src/app/models/post';
import { PostService } from 'src/app/services/post.service';

@Component({
  selector: 'app-post',
  templateUrl: './post.component.html',
  styleUrls: ['./post.component.scss']
})
export class PostComponent implements OnInit {

  
  constructor(private postSrvice:PostService) { }

  ngOnInit(): void {
    
  }

  allTodos$:Observable<Ipost[]> = this.postSrvice.fetchPosts()

}
