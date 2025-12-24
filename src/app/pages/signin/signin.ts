import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { SigninService } from '../../services/signin-service';
import { Router, RouterLink } from "@angular/router";
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-signin',
  imports: [
    MatIconModule,
    MatButtonModule,
    ReactiveFormsModule,
    MatInputModule,
    RouterLink
],
  templateUrl: './signin.html',
  styleUrl: './signin.scss',
})
export class Signin {
  constructor(private signInService: SigninService, private router: Router) {}

  username = new FormControl('', [Validators.required]);
  password = new FormControl('', [Validators.required]);

  submit(event: Event) {
    event.preventDefault();
    const username: string = this.username.value ?? '';
    const password: string = this.password.value ?? '';

    this.signInService.signIn(username, password).subscribe({
      next: (res) => {
        const token = res.token;
        localStorage.setItem('token', token);
        this.router.navigate(['/']);
      },
      error: (err) => {
        alert('Invalid Credentials');
      }
    })
  }
}
