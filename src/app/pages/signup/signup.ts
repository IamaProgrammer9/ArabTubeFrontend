import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { Router, RouterLink } from "@angular/router";
import { SignupService } from '../../services/signup-service';

@Component({
  selector: 'app-signup',
  imports: [
    MatIconModule,
    MatInputModule,
    MatButtonModule,
    ReactiveFormsModule,
    RouterLink
],
  templateUrl: './signup.html',
  styleUrl: './signup.scss',
})
export class Signup {
  constructor(private signupService: SignupService, private router: Router) {}

  username = new FormControl('', [Validators.required]);
  password = new FormControl('', [Validators.required]);
  password_again = new FormControl('', [Validators.required]);
  signupMessage: string = 'Your Info';
  hasError: boolean = false;

  @ViewChild('submitButton', { read: ElementRef }) submitButton!: ElementRef;

  submit(event: Event) {
    event.preventDefault();
    if (!this.username.valid || !this.password.valid || !this.password_again.valid) {
      this.signupMessage = 'Complete your credentials!';
      return;
    };
    const username = this.username.value;
    const password = this.password.value;

    this.signupService.signUp(username as string, password as string).subscribe({
      next: (res) => {
        console.log(res);
        this.router.navigate(['/signin']);
      },
      error: (err) => {
        // Username already exists!
        if (err.error.username) {
          this.username.setErrors({ alreadyExists: true });
          this.signupMessage = 'Username already exists!';
        } else {
          this.signupMessage = 'Error happened while signing up';
        };
      }
    })
  }

  // Real time typing functions
  passwordInput() {
    const password = this.password.value ?? '';
    if (password.length < 8) {
      this.password.setErrors({ length: true });
    }
  }

  passwordAgainInput() {
    const password_again = this.password_again.value ?? '';
    const password = this.password.value ?? '';
    if (password_again != password) {
      this.password_again.setErrors({ match: true });
    }
  }
}
