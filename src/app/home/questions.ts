import { Component, signal } from '@angular/core';
import { Reveal } from '../core/reveal';

@Component({
  selector: 'nr-questions',
  imports: [Reveal],
  template: `
    <section>
      <div class="inner">
        <h2 class="t-title" nrReveal>Questions <br class="from-tablet" /><strong>people ask</strong></h2>
        <ul nrReveal style="--wait: 80ms">
          @for (item of items; track item.ask; let i = $index) {
            <li [class.open]="open() === i">
              <h3 class="t-sub">
                <button
                  type="button"
                  [id]="'ask-' + i"
                  [attr.aria-expanded]="open() === i"
                  [attr.aria-controls]="'answer-' + i"
                  (click)="toggle(i)"
                >
                  {{ item.ask }}<i aria-hidden="true"></i>
                </button>
              </h3>
              <div class="answer" role="region" [id]="'answer-' + i" [attr.aria-labelledby]="'ask-' + i" [inert]="open() !== i">
                <div>
                  <p class="muted">{{ item.answer }}</p>
                </div>
              </div>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    section {
      padding: 40px var(--side) 150px;
    }
    .inner {
      display: grid;
      grid-template-columns: minmax(240px, 1fr) minmax(0, 760px);
      gap: 40px;
      align-items: start;
    }
    li {
      border-bottom: 1px solid var(--line);
    }
    button {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 24px;
      width: 100%;
      padding: 26px 0;
      text-align: left;
    }
    i {
      position: relative;
      flex: none;
      width: 24px;
      height: 24px;
    }
    i::before,
    i::after {
      content: '';
      position: absolute;
      left: 5px;
      top: 11.2px;
      width: 14px;
      height: 1.6px;
      border-radius: 2px;
      background: currentColor;
      transition: transform 0.4s var(--ease);
    }
    i::after {
      transform: rotate(90deg);
    }
    .open i::before {
      transform: rotate(45deg) scaleX(1.2);
    }
    .open i::after {
      transform: rotate(135deg) scaleX(1.2);
    }
    .answer {
      display: grid;
      grid-template-rows: 0fr;
      visibility: hidden;
      transition:
        grid-template-rows 0.45s var(--ease),
        margin-top 0.45s var(--ease),
        visibility 0s 0.45s;
    }
    .open .answer {
      margin-top: -14px;
      grid-template-rows: 1fr;
      visibility: visible;
      transition-delay: 0s;
    }
    .answer > div {
      overflow: hidden;
    }
    p {
      padding-bottom: 26px;
    }
    @media (max-width: 1000px) {
      .inner {
        grid-template-columns: minmax(0, 1fr);
        gap: 24px;
      }
    }
    @media (max-width: 767px) {
      section {
        padding: 96px var(--side) 88px;
      }
      .inner {
        gap: 16px;
      }
      p {
        font-size: 18px;
        line-height: 28px;
      }
    }
  `,
})
export class Questions {
  protected readonly open = signal(0);

  /** The first answer is from the landing page design, the others from the Nearo case study and the app's screens. */
  protected readonly items = [
    {
      ask: 'Can I download Nearo?',
      answer: 'Not yet. Nearo is a design concept with a working prototype. You can open it in your browser and try every main screen.',
    },
    {
      ask: 'What happens if a payment fails?',
      answer: 'The dial goes back, and the app says that no money has left your account.',
    },
    {
      ask: 'What if I miss a month?',
      answer: 'The date moves by a month. The app says so, without blame.',
    },
    {
      ask: 'Can I change how much I put in?',
      answer: 'Yes. You choose the amount each time, and each amount shows the date it leads to before you move any money.',
    },
    {
      ask: 'What are round-ups?',
      answer:
        'Small amounts that come in by themselves. Each payment is rounded up and the difference goes to your goal. You can switch them off.',
    },
  ];

  protected toggle(index: number): void {
    this.open.update((now) => (now === index ? -1 : index));
  }
}
