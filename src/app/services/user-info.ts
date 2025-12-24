import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { catchError, map, Observable, of } from 'rxjs';
import { apiUrl } from './apiUrl';

export interface User {
  username: string,
  profileIcon: string,
}

@Injectable({
  providedIn: 'root',
})
export class UserInfo {
  constructor (private http: HttpClient) {};

  private _user = signal<User | null>(null);
  user = this._user.asReadonly();

  setUser(user: User) {
    this._user.set(user);
  }

  clearUser() {
    this._user.set(null);
  }

  isLoggedIn: boolean = false;

  checkLoggedIn() {
    return this.http.get(`${apiUrl}/signin/isLogged`)
  }
}
