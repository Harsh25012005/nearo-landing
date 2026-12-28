import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Logo } from '../shared/logo';

@Component({
  selector: 'nr-not-found',
  imports: [Logo, RouterLink],
  template: `
    <main>
      <a routerLink="/" aria-label="Nearo, home"><nr-logo /></a>
      <div>
        <h1 class="t-hero">You are <strong>not</strong><br />near it yet.</h1>
        <p class="muted">This page does not exist.</p>
        <a class="btn main" routerLink="/">Back to the start</a>
      </div>
    </main>
  `,
  styles: `
    main {
      display: flex;
      flex-direction: column;
      align-items: start;
      min-height: 100dvh;
      padding: 45px var(--side);
      background: var(--pale-window);
    }
    div {
      margin-block: auto;
    }
    p {
      margin: 20px 0 32px;
    }
  `,
})
export class NotFoundPage {}
