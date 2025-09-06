import { Component, OnInit } from '@angular/core';
import { Ipost } from '../models/post.model';
import { PostService } from '../services/postservice';

@Component({
  selector: 'app-posts',
  standalone: false,
  templateUrl: './posts.html',
  styleUrls: ['./posts.css']
})
export class Posts implements OnInit {
  showposts: Ipost[] = [];
  showform: boolean = false;
  comment: string = "";
  newpost: Ipost = {
    id: 0,
    date: new Date(),
    title: '',
    body: '',
    userid: 0,
    imgurl: '',
    likes: 0,
    comments: [],
    dislikes: 0
  };
  constructor(private hamde: PostService) { }
  ngOnInit() {
    this.loadposts();
  }
  loadposts() {
    this.hamde.getposts().subscribe(Posts => {
      this.showposts = Posts
    });
  }

  toggleform() {
    this.showform = !this.showform
  }
  addpost() {
    this.hamde.addpost(this.newpost).subscribe(() => this.loadposts());
    
  }

  deletepost(id: number) {
    this.hamde.deletepost(id).subscribe(()=> this.loadposts());
  }
  likecounter(post: Ipost) {
    this.hamde.likepost(post).subscribe(() => this.loadposts());

  }

  addcomment(post: Ipost) {
    this.hamde.addComment(post, this.comment).subscribe(()=> this.loadposts());
    this.comment = "";
  }
  dislike(post: Ipost): void {
    if (post.dislikes >= 0) {
      post.dislikes++;
    }
  }
}

