import { Injectable } from '@angular/core';
import { Ipost } from '../models/post.model';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PostService {
  private apiUrl = 'http://localhost:3000/posts';
  constructor(private http: HttpClient) { }
  getposts():Observable<Ipost[]>{
    return this.http.get<Ipost[]>(this.apiUrl);
  }


addpost(post:Ipost):Observable<Ipost>{
  return this.http.post<Ipost>(this.apiUrl,post);
}

updatapost(post:Ipost):Observable<Ipost>{
  return this.http.put<Ipost>(`${this.apiUrl}/${post.id}`, post);

}

deletepost(id:number):Observable<void>{
  return this.http.delete<void>(`${this.apiUrl}/${id}`);
}
likepost(post: Ipost):Observable<Ipost>{
  const postlike = { ...post, likes: post.likes + 1 };
  return this.http.put<Ipost>(`${this.apiUrl}/${post.id}`, postlike);
}

addComment(post:Ipost,comment:string):Observable<Ipost>{
  const postcomment = { ...post, comments: [...post.comments, comment] };
  return this.http.put<Ipost>(`${this.apiUrl}/${post.id}`, postcomment);
}
}
