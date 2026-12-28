import { Component } from '@angular/core';
import { Reveal } from '../core/reveal';
import { CountUp } from '../shared/count-up';
import { Phone } from '../shared/phone';

@Component({
  selector: 'nr-story',
  imports: [CountUp, Phone, Reveal],
  template: `
    <section class="section">
      <div class="inner split">
        <div class="text" nrReveal>
          <h2 class="t-title">Look back at<br /><strong>how you got here</strong></h2>
          <p class="muted">The story shows what you put in each month, and the small amounts that came in by themselves.</p>
        </div>
        <div class="facts" nrReveal>
          <div>
            <p class="t-number"><nr-count [value]="10500" before="₹" /></p>
            <p class="muted">A month, on average</p>
          </div>
          <div>
            <p class="t-number"><nr-count [value]="340" before="₹" /></p>
            <p class="muted">From round-ups</p>
          </div>
        </div>
        <div class="panel" nrReveal style="--wait: 80ms">
          <nr-phone screen="story" alt="Six months of saving for Pangong in the app: ₹63,000 from July to December" />
        </div>
      </div>
    </section>
  `,
  styles: `
    .split {
      grid-template-rows: 1fr auto auto 1fr;
      row-gap: 0;
    }
    .text {
      grid-area: 2 / 1;
      gap: 20px;
    }
    .text > p {
      max-width: 420px;
    }
    .facts {
      grid-area: 3 / 1;
      padding-top: 40px;
    }
    .panel {
      grid-area: 1 / 2 / -1;
    }
    nr-phone {
      width: 290px;
      margin: 70px auto 0;
    }
    @media (max-width: 900px) {
      .split {
        grid-template-rows: none;
        gap: 40px;
      }
      .text,
      .facts,
      .panel {
        grid-area: auto;
      }
      .facts {
        order: 1;
        padding-top: 0;
      }
    }
    @media (max-width: 767px) {
      .split {
        gap: 28px;
      }
      .text {
        gap: 12px;
      }
      .text > p {
        max-width: 340px;
      }
      nr-phone {
        width: 214px;
        margin-top: 40px;
      }
    }
  `,
})
export class Story {}
