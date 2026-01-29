import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appCardShadow]',
  standalone: false
})
export class CardShadow {

  constructor(private el: ElementRef) { }

  @HostListener('mouseenter')
  onEnter() {
    this.el.nativeElement.style.boxShadow =
      '0 8px 20px rgba(0,0,0,0.2)';
    this.el.nativeElement.style.transition = '0.3s';
  }

  @HostListener('mouseleave')
  onLeave() {
    this.el.nativeElement.style.boxShadow = '';
  }

}
