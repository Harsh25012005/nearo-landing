import { Component } from '@angular/core';

@Component({
  selector: 'nr-logo',
  template: `<img src="favicon.svg" width="30" height="30" alt="" /><span>nearo</span>`,
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 22px;
      line-height: 30px;
      font-weight: 600;
      letter-spacing: -0.02em;
    }
  `,
})
export class Logo {}
