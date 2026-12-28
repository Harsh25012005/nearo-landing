import { Component, DestroyRef, ElementRef, afterNextRender, inject, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { menu } from '../core/links';
import { Logo } from '../shared/logo';

@Component({
  selector: 'nr-nav',
  imports: [Logo, RouterLink],
  template: `
    <header [class.open]="open()">
      <div class="bar">
        <a routerLink="/" class="logo" aria-label="Nearo, home" (click)="toTop()"><nr-logo /></a>
        <nav aria-label="Main">
          @for (item of menu; track item.id) {
            <a class="t-label" routerLink="/" [fragment]="item.id">{{ item.label }}</a>
          }
        </nav>
        <a class="btn main try" routerLink="/app">Try the app</a>
        <button
          #toggle
          class="toggle"
          type="button"
          aria-controls="phone-menu"
          [attr.aria-expanded]="open()"
          [attr.aria-label]="open() ? 'Close menu' : 'Open menu'"
          (click)="open.set(!open())"
        >
          <i></i><i></i>
        </button>
      </div>
      <div class="sheet" id="phone-menu" [inert]="!open()">
        <div>
          @for (item of menu; track item.id) {
            <a class="t-sub" routerLink="/" [fragment]="item.id" (click)="open.set(false)">{{ item.label }}</a>
          }
          <a class="btn main" routerLink="/app">Try the app</a>
        </div>
      </div>
    </header>
  `,
  styleUrl: './nav.css',
  host: { '(document:keydown.escape)': 'close()', '(document:click)': 'outside($event)' },
})
export class Nav {
  protected readonly menu = menu;
  protected readonly open = signal(false);
  private readonly toggle = viewChild.required<ElementRef<HTMLButtonElement>>('toggle');
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const wide = matchMedia('(min-width: 861px)');
      const shut = () => this.open.set(false);
      wide.addEventListener('change', shut);
      destroyRef.onDestroy(() => wide.removeEventListener('change', shut));
    });
  }

  protected toTop(): void {
    this.open.set(false);
    scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }

  protected close(): void {
    if (!this.open()) return;
    this.open.set(false);
    this.toggle().nativeElement.focus();
  }

  protected outside(event: Event): void {
    if (this.open() && !this.host.nativeElement.contains(event.target as Node)) this.open.set(false);
  }
}
