import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Ipost } from '../models/post';

@Injectable({
  providedIn: 'root'
})
export class PostService {
BASE_URL = environment.BASE_URL
POST_URL = `${this.BASE_URL}/posts`

  constructor(private _http:HttpClient) { }

  fetchPosts():Observable<Ipost[]>{
    return this._http.get<Ipost[]>(this.POST_URL)
  }
}
