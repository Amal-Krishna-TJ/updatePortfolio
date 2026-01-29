import { Component } from '@angular/core';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  username = '';
  password = '';
  errorMessage = '';

  constructor(private authService: AuthService,private router: Router) {}

  login() {
    this.authService.login(this.username, this.password)
      .subscribe(success => {
        if (success) {
          this.router.navigate(['/admin']);
        } else {
          this.errorMessage = 'Invalid Credentials';
        }
      });
  }
}
