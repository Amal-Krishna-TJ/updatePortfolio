import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: false,
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  pageSelected = false;
  selectedPage: string = '';

  selectPage(page: string) {
    this.pageSelected = true;
    this.selectedPage = page;
  }

}
