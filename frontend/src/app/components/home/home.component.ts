import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  standalone: false
})
export class HomeComponent implements OnInit {
  content?: string;

  constructor() { }

  ngOnInit(): void {
    this.content = "Article Management Platform";
  }
}
