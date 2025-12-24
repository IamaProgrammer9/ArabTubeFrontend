import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { apiUrl } from './apiUrl';

@Injectable({
  providedIn: 'root',
})
export class SignupService {
  constructor(private http: HttpClient) {}

  signUp(username: string, password: string) {
    return this.http.post(`${apiUrl}/signup/`, {
      username: username,
      password: password,
    }, { withCredentials: true })
  }
}
