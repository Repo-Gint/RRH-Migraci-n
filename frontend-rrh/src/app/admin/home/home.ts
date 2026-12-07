import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Sidenav } from '../components/sidenav/sidenav';
import { Inactivity } from '../services/inactivity/inactivity';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [Sidenav, RouterOutlet],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit, OnDestroy {
  constructor(private inactivity: Inactivity) {}

  ngOnInit(): void {
    this.inactivity.iniciarVigilancia();
  }

  ngOnDestroy(): void {
    this.inactivity.detenerVigilancia();
  }
}