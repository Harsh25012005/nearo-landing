import { Component } from '@angular/core';
import { Reveal } from '../core/reveal';
import { CountUp } from '../shared/count-up';
import { Icon, IconName } from '../shared/icon';
import { Phone } from '../shared/phone';
import { Ruler } from '../shared/ruler';

interface Goal {
  icon: IconName;
  name: string;
  left: string;
  share: number;
}

@Component({
  selector: 'nr-goals',
  imports: [CountUp, Icon, Phone, Reveal, Ruler],
  template: `
    <section class="section">
      <div class="inner split">
        <div class="panel" nrReveal>
          <nr-phone screen="all" alt="Four goals side by side in the app, with ₹3,20,300 saved in all" />
        </div>
        <div class="text" nrReveal style="--wait: 80ms">
          <h2 class="t-title">Every goal<br /><strong>on one page</strong></h2>
          <p class="muted">Goals sit side by side, so the one that is nearly done is easy to spot.</p>
          <ul class="from-tablet">
            @for (goal of goals; track goal.name; let i = $index) {
              <li [class.blue]="i === 0">
                <nr-icon [name]="goal.icon" />
                <div>
                  <h3 class="t-label">{{ goal.name }}</h3>
                  <p class="t-small muted">{{ goal.left }} to go</p>
                </div>
                <nr-ruler [share]="goal.share" [count]="26" [style.--wait]="i * 90 + 'ms'" />
                <p class="t-sub"><nr-count [value]="goal.share * 100" after="%" /></p>
              </li>
            }
          </ul>
        </div>
      </div>
    </section>
  `,
  styles: `
    .section {
      padding-block: 88px;
    }
    .split {
      grid-template-columns: minmax(0, 600fr) minmax(0, 560fr);
      gap: 120px;
    }
    nr-phone {
      width: 290px;
      margin: 70px auto 0;
    }
    .text {
      gap: 20px;
    }
    ul {
      padding-top: 16px;
    }
    li {
      display: grid;
      grid-template-columns: 24px minmax(0, 1fr) 212px 64px;
      align-items: center;
      gap: 16px;
      padding: 18px 0;
      border-bottom: 1px solid var(--line-soft);
    }
    li > .t-sub {
      text-align: right;
    }
    nr-ruler {
      --w: 1.8px;
      --tall: 18px;
      --short: 12px;
      --needle: 22px;
      --needle-w: 2.6px;
      --dot: 9px;
      margin-inline: 5px;
    }
    .blue nr-ruler {
      color: var(--blue);
    }
    @media (max-width: 1240px) {
      .split {
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        gap: 48px;
      }
      li {
        grid-template-columns: 24px minmax(0, 1fr) 130px 56px;
      }
    }
    @media (max-width: 900px) {
      .split {
        grid-template-columns: minmax(0, 1fr);
        gap: 40px;
      }
      li {
        grid-template-columns: 24px minmax(0, 1fr) 240px 64px;
      }
      .text {
        order: -1;
      }
    }
    @media (max-width: 767px) {
      .section {
        padding-bottom: 0;
      }
      .split,
      .text {
        gap: 12px;
      }
      nr-phone {
        width: 214px;
        margin-top: 40px;
      }
    }
  `,
})
export class Goals {
  protected readonly goals: Goal[] = [
    { icon: 'lake', name: 'Pangong, June', left: '₹27,000', share: 0.7 },
    { icon: 'rain', name: 'Rainy days', left: '₹54,000', share: 0.64 },
    { icon: 'flat', name: 'First flat', left: '₹6,56,000', share: 0.18 },
    { icon: 'bass', name: 'Bass guitar', left: '₹1,200', share: 0.94 },
  ];
}
