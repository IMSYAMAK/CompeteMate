import { Component } from '@angular/core';
import {CommonModule} from '@angular/common';
import { FormsModule} from '@angular/forms';
import {RouterModule} from '@angular/router';
import {HttpClient} from '@angular/common/http';
@Component({
  selector: 'app-register',
  imports: [CommonModule, FormsModule,RouterModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  constructor(private http: HttpClient) {
  }

  // Must be public (or remove strictPropertyInitialization in tsconfig)
  user = {
    name: '',
    email: '',
    collegeName: '',
    password: '',
    confirmPassword: ''
  };
    onSubmit() {
    if (this.user.password !== this.user.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    // Prepare data exactly as backend expects
    const registerData = {
      name: this.user.name,
      email: this.user.email,
      collegeName: this.user.collegeName,
      password: this.user.password
    };

    // Now this works perfectly
    this.http.post('http://localhost:8080/users/register', registerData)
      .subscribe({
        next: (res: any) => {
          alert("Student Registered Successfully!");
          console.log("Success:", res);
          // Optional: redirect to login
          // this.router.navigate(['/login']);
        },
        error: (err) => {
          console.error("Registration failed:", err);
          alert("Registration failed. Please try again.");
        }
      });
  }
}
