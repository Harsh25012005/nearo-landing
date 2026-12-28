import { Component } from '@angular/core';
import { Reveal } from '../core/reveal';
import { Icon } from '../shared/icon';

@Component({
  selector: 'nr-left-out',
  imports: [Icon, Reveal],
  template: `
    <section>
      <div class="inner">
        <h2 class="t-title" nrReveal>What you will <strong>not</strong>&ngsp;<br class="to-phone" />find here</h2>
        <ul>
          @for (item of items; track item.title; let i = $index) {
            <li nrReveal [style.--wait]="i * 80 + 'ms'">
              <nr-icon name="close" />
              <h3 class="t-sub">{{ item.title }}</h3>
              <p class="muted">{{ item.text }}</p>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    section {
      padding: 130px var(--side);
    }
    ul {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 80px;
      margin-top: 64px;
    }
    li {
      display: grid;
      align-content: start;
      gap: 12px;
    }
    nr-icon {
      --icon: 28px;
    }
    p {
      max-width: 330px;
    }
    @media (max-width: 1240px) {
      section {
        padding-block: 96px;
      }
      ul {
        gap: 32px;
      }
    }
    @media (max-width: 900px) {
      ul {
        grid-template-columns: minmax(0, 1fr);
        margin-top: 40px;
      }
      p {
        max-width: 480px;
      }
    }
    @media (max-width: 767px) {
      section {
        padding-bottom: 0;
      }
      ul {
        margin-top: 32px;
      }
      li {
        gap: 6px;
      }
    }
  `,
})
export class LeftOut {
  protected readonly items = [
    { title: 'No streaks or badges', text: 'They reward you for opening the app. The goal should be the reward.' },
    { title: 'No comparing with friends', text: 'Money is private, and other people pay other rents.' },
    { title: 'No blame for a missed month', text: 'The date moves by a month. The app says so, and that is all.' },
  ];
}
