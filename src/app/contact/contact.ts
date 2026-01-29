import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: false,
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  pageSelected = false;
  selectedPage: string = '';

  selectPage(page: string) {
    this.pageSelected = true;
    this.selectedPage = page;
  }
}
