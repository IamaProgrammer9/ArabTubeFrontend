import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./components/header/header";
import { UserInfo, User } from './services/user-info';
import { MatIconRegistry } from '@angular/material/icon';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  constructor(private userInfo: UserInfo, iconRegistry: MatIconRegistry) {
    // iconRegistry.setDefaultFontSetClass('material-symbols-outlined');
  }

  protected readonly title = signal('ArabTubeFrontend');

  ngOnInit() {
    this.userInfo.checkLoggedIn().subscribe({
      next: (res) => {
        this.userInfo.setUser(res as User);
        this.userInfo.isLoggedIn = true;
      },
      error: (err) => {
        console.log(err.error);
      }
    })
  }
}
