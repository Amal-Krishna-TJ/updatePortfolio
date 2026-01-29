import { Component } from '@angular/core';
import { AdminService } from '../../services/admin';

@Component({
  selector: 'app-about-home',
  standalone: false,
  templateUrl: './about-home.html',
  styleUrl: './about-home.css',
})
export class AboutHome {
  aboutText: string = '';
  aboutList: string[] = [
    'I am a passionate Angular developer.',
    'I love building modern web applications.'
  ];

  addAbout() {
    if (this.aboutText.trim()) {
      this.aboutList.push(this.aboutText);
      this.aboutText = '';
    }
  }
}
