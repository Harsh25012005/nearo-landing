import { Component, afterNextRender, inject, signal } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { prototype } from '../core/links';
import { Icon } from '../shared/icon';

/** The Figma prototype, full screen. It is an embed, so it opens without a Figma account. */
@Component({
  selector: 'nr-try-app',
  imports: [Icon, RouterLink],
  template: `
    <header>
      <a class="t-label" routerLink="/"><nr-icon name="close" />Close</a>
      <h1 class="t-label">Nearo</h1>
    </header>
    <main>
      <p class="t-label muted" role="status">Opening the app</p>
      @if (address(); as address) {
        <iframe [src]="address" [class.phone]="phone()" title="Nearo, clickable prototype" allow="fullscreen"></iframe>
      }
    </main>
  `,
  styles: `
    :host {
      position: fixed;
      inset: 0;
      display: grid;
      grid-template-rows: auto 1fr;
      background: #000;
      color: #fff;
    }
    header {
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      align-items: center;
      padding: 8px 12px;
      padding-top: max(8px, env(safe-area-inset-top));
    }
    a {
      justify-self: start;
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 11px 18px 11px 14px;
      border-radius: 999px;
      background: rgb(255 255 255 / 0.12);
      --icon: 18px;
    }
    main {
      position: relative;
      overflow: hidden;
    }
    p {
      position: absolute;
      inset: 0;
      display: grid;
      place-items: center;
    }
    /* Figma keeps empty space round a design. The frame is larger by that much, so the app reaches the edges. */
    iframe {
      position: absolute;
      inset: -60px -48px;
      width: calc(100% + 96px);
      height: calc(100% + 120px);
      border: 0;
    }
    iframe.phone {
      inset: -72px -48px;
      height: calc(100% + 144px);
    }
  `,
})
export class TryAppPage {
  private readonly sanitizer = inject(DomSanitizer);
  protected readonly phone = signal(false);
  protected readonly address = signal<SafeResourceUrl | null>(null);

  constructor() {
    afterNextRender(() => {
      const phone = matchMedia('(max-width: 600px), (max-height: 600px)').matches;
      this.phone.set(phone);
      this.address.set(this.sanitizer.bypassSecurityTrustResourceUrl(prototype + (phone ? '&device-frame=false' : '')));
    });
  }
}
