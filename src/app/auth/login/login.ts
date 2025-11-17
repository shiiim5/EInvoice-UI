import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../auth';
import { CommonModule, NgIf } from '@angular/common';

@Component({
  selector: 'app-login',
    standalone: true,
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
 loginForm: FormGroup;
   errorMessage = '';

  constructor(private fb: FormBuilder, private auth: AuthService) {
    console.log("loginnnnnnnnnn")
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

    get f() {
    return this.loginForm.controls;
  }

  onSubmit() {
    if (this.loginForm.invalid) {
      this.errorMessage = "Please fill all fields correctly.";
      return;
    }
    if (this.loginForm.valid) {
      this.auth.login(this.loginForm.value).subscribe(
        (res) => console.log("Logged in!", res),
        (err) => console.log("Error", err)
      );
    }
  }
}
