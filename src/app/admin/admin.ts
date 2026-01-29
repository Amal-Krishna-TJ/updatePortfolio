import { Component, OnInit } from '@angular/core';
import { AdminService } from '../services/admin';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-admin',
  standalone: false,
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin implements OnInit{
  aboutList: any[] = [];
  aboutText = '';
  editId: number | null = null;

  constructor(private adminService: AdminService, private authService: AuthService) {}

  ngOnInit(): void {
    this.loadAbout();
  }

  // 🔹 Load Data
  loadAbout() {
    this.adminService.getAbout().subscribe(data => {
      this.aboutList = data;
    });
  }

  // 🔹 Add or Update
  saveAbout() {
    if (this.editId) {
      this.adminService.editAbout(this.editId, {
        description: this.aboutText
      }).subscribe(() => {
        this.resetForm();
        this.loadAbout();
      });
    } else {
      this.adminService.addAbout({
        description: this.aboutText
      }).subscribe(() => {
        this.resetForm();
        this.loadAbout();
      });
    }
  }

  // 🔹 Edit
  editAbout(item: any) {
    this.aboutText = item.description;
    this.editId = item.id;
  }

  // 🔹 Delete
  deleteAbout(id: number) {
    this.adminService.deleteAbout(id).subscribe(() => {
      this.loadAbout();
    });
  }

  resetForm() {
    this.aboutText = '';
    this.editId = null;
  }

  logoutAdmin() {
    this.authService.logout();
  }
}
