import { ViewportScroller } from '@angular/common';
import { Component, afterNextRender, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'nr-root',
  imports: [RouterOutlet],
  template: `<router-outlet />`,
})
export class App {
  constructor() {
    // Leaves room for the fixed top bar when a link jumps to a part of the page
    inject(ViewportScroller).setOffset(() => [0, innerWidth < 861 ? 60 : 80]);
    afterNextRender(() => ((window as { nearoReady?: boolean }).nearoReady = true));
  }
}
