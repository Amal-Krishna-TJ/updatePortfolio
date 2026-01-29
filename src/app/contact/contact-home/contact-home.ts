import { Component } from '@angular/core';
import { AdminService } from '../../services/admin';

@Component({
  selector: 'app-contact-home',
  standalone: false,
  templateUrl: './contact-home.html',
  styleUrl: './contact-home.css',
})
export class ContactHome {
  name: string = '';
  email: string = '';
  message: string = '';

  contactList: any[] = [];

  submitContact() {
    if (this.name && this.email && this.message) {
      this.contactList.push({
        name: this.name,
        email: this.email,
        message: this.message
      });

      this.name = '';
      this.email = '';
      this.message = '';
    }
  }
}
