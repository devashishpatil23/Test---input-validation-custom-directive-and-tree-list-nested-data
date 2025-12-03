import {
  Directive,
  ElementRef,
  Input,
  Renderer2,
  HostListener,
} from '@angular/core';

@Directive({
  selector: '[appChangeColor]',
})
export class ChangeColorDirective {
  @Input('appChangeColor') color!: number;

  private textColor = '#000';

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  @HostListener('mouseenter')
  onMouseEnter() {
    if (this.color >= 1 && this.color <= 5) {
      this.renderer.setStyle(this.el.nativeElement, 'color', '#CCCC00');
    } else if (this.color >= 6 && this.color <= 10) {
      this.renderer.setStyle(this.el.nativeElement, 'color', '#CC0000');
    }
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    this.renderer.setStyle(this.el.nativeElement, 'color', this.textColor);
  }
}
