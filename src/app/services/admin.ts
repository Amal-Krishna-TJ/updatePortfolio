import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AdminService {

  private baseUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  // 🔹 ABOUT APIs
  // 🔹 GET ALL
  getAbout(): Observable<any> {
    return this.http.get(`${this.baseUrl}/about`);
  }

  // 🔹 ADD
  addAbout(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/about`, data);
  }

  // 🔹 UPDATE
  editAbout(id: number, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/about/${id}`, data);
  }

  // 🔹 DELETE
  deleteAbout(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/about/${id}`);
  }
  

  // 🔹 CONTACT APIs
  getContact(): Observable<any> {
    return this.http.get(`${this.baseUrl}/contact`);
  }

  updateContact(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/contact`, data);
  }
}
