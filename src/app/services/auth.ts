import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private baseUrl = 'http://localhost:3000/admin';

  constructor(private http: HttpClient,
              private router: Router) {}

  login(username: string, password: string): Observable<boolean> {
    return this.http.get<any>(this.baseUrl).pipe(
      map(admin => {
        if (admin.username === username &&
            admin.password === password) {
          localStorage.setItem('isLoggedIn', 'true');
          return true;
        }
        return false;
      })
    );
  }

  logout() {
    localStorage.removeItem('isLoggedIn');
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    return localStorage.getItem('isLoggedIn') === 'true';
  }
}
