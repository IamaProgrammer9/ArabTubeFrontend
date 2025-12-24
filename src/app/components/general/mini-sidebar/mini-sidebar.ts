import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltip } from "@angular/material/tooltip";

@Component({
  selector: 'app-mini-sidebar',
  imports: [
    MatButtonModule,
    MatIconModule,
    MatTooltip
],
  templateUrl: './mini-sidebar.html',
  styleUrl: './mini-sidebar.scss',
})
export class MiniSidebar {
  items: {name: string, icon: string}[] = [
    { name: 'Home', icon: 'home' },
    { name: 'Explore', icon: 'explore'},
    { name: 'Subscriptions', icon: 'subscriptions' },
    { name: 'Trending', icon: 'local_fire_department' },
    { name: 'History', icon: 'history '},
  ]

  activeItemIndex: number = 0;
}
