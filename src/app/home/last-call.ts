import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { author, menu } from '../core/links';
import { Reveal } from '../core/reveal';
import { Logo } from '../shared/logo';

@Component({
  selector: 'nr-last-call',
  imports: [Logo, Reveal, RouterLink],
  template: `
    <section aria-labelledby="saving">
      <div class="inner window" nrReveal>
        <h2 class="t-title" id="saving">What are you <br class="to-phone" /><strong>saving for?</strong></h2>
        <div class="actions">
          <a class="btn" routerLink="/app">Try the app</a>
          <a class="btn clear" routerLink="/" fragment="dial"
            ><span class="from-tablet">See how it works</span><span class="to-phone">How it works</span></a
          >
        </div>
        @for (hand of hands; track hand.file) {
          <img
            [class]="hand.file"
            [src]="'images/hand-' + hand.file + '-1080.webp'"
            [attr.srcset]="'images/hand-' + hand.file + '-540.webp 540w, images/hand-' + hand.file + '-1080.webp 1080w'"
            sizes="(max-width: 767px) 430px, 540px"
            width="1080"
            height="1224"
            [alt]="hand.alt"
            loading="lazy"
          />
        }
      </div>
    </section>
    <footer>
      <div class="inner">
        <a routerLink="/" class="logo" aria-label="Nearo, back to the top" (click)="toTop()"><nr-logo /></a>
        <nav aria-label="Footer">
          @for (item of menu; track item.id) {
            <a class="t-label" routerLink="/" [fragment]="item.id">{{ item.label }}</a>
          }
        </nav>
        <p class="t-small muted">Nearo is a design concept by Harsh Vaghela. All amounts are examples.</p>
        <a class="t-small muted author" [href]="author.url">{{ author.name }}</a>
      </div>
    </footer>
  `,
  styleUrl: './last-call.css',
})
export class LastCall {
  protected readonly author = author;
  protected readonly menu = menu;
  protected readonly hands = [
    { file: 'story', alt: 'A hand holding a phone with the story of a goal' },
    { file: 'done', alt: 'A hand holding a phone that says You’re there, with ₹18,500 saved in seven months' },
  ];

  protected toTop(): void {
    scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
}
