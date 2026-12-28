import { Component, input } from '@angular/core';

/** A phone with one of the app's screens. Its box is the phone body; the side buttons stick out a little. */
@Component({
  selector: 'nr-phone',
  template: `<img
    [src]="file(880)"
    [attr.srcset]="file(440) + ' 440w, ' + file(880) + ' 880w'"
    [attr.sizes]="sizes()"
    width="880"
    height="1809"
    [alt]="alt()"
    [attr.loading]="soon() ? 'eager' : 'lazy'"
    [attr.fetchpriority]="soon() ? 'high' : null"
  />`,
  styles: `
    :host {
      display: block;
    }
    img {
      width: 101.43%;
      max-width: none;
      height: auto;
      margin-left: -0.71%;
    }
  `,
})
export class Phone {
  readonly screen = input.required<'all' | 'story' | 'goal'>();
  readonly alt = input('');
  readonly sizes = input('294px');
  /** True for phones seen as soon as the page opens. */
  readonly soon = input(false);
  protected file(width: number): string {
    return `images/phone-${this.screen()}-${width}.webp`;
  }
}
