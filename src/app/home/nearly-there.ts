import { Component } from '@angular/core';
import { Reveal } from '../core/reveal';
import { CountUp } from '../shared/count-up';
import { Ruler } from '../shared/ruler';

@Component({
  selector: 'nr-nearly-there',
  imports: [CountUp, Reveal, Ruler],
  template: `
    <section class="section">
      <div class="inner">
        <div class="head" nrReveal>
          <h2 class="t-title">Know early<br /><strong>when you are close</strong></h2>
          <p class="muted">
            ₹1,200 left on the guitar. The goal that is nearly done always stands out. The card turns full and offers one next step: move
            the money to your account.
          </p>
        </div>
        <nr-ruler class="long" [share]="0.94" [count]="101" [tallEvery]="10" />
        <p class="t-label ends"><span>Bass guitar</span><span>94% there</span></p>
        <dl class="facts" nrReveal>
          @for (fact of facts; track fact.name) {
            <div>
              <dt class="muted">{{ fact.name }}</dt>
              <dd class="t-number">
                @if (fact.amount) {
                  <nr-count [value]="fact.amount" before="₹" />
                } @else {
                  {{ fact.text }}
                }
              </dd>
            </div>
          }
        </dl>
      </div>
    </section>
  `,
  styles: `
    .head {
      display: flex;
      justify-content: space-between;
      align-items: end;
      gap: 48px;
    }
    .head p {
      flex: 0 1 440px;
    }
    nr-ruler {
      margin-top: 60px;
    }
    .ends {
      display: flex;
      justify-content: space-between;
      margin-top: 18px;
    }
    dl {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 24px 80px;
      margin-top: 64px;
    }
    dt {
      order: 1;
    }
    dd {
      margin: 0;
    }
    @media (max-width: 1240px) {
      dl {
        gap: 24px;
      }
    }
    @media (max-width: 900px) {
      .head {
        display: grid;
        gap: 16px;
      }
      .head p {
        max-width: 480px;
      }
    }
    @media (max-width: 767px) {
      .head {
        gap: 12px;
      }
      nr-ruler {
        margin-top: 34px;
      }
      .ends {
        margin-top: 14px;
      }
      dl {
        grid-template-columns: 1fr 1fr;
        gap: 24px 16px;
        margin-top: 36px;
      }
    }
  `,
})
export class NearlyThere {
  protected readonly facts = [
    { name: 'Goal', amount: 18500 },
    { name: 'Saved so far', amount: 17300 },
    { name: 'Left to go', amount: 1200 },
    { name: 'Started', text: 'June' },
  ];
}
