import { Component } from '@angular/core';
import { Reveal } from '../core/reveal';
import { CountUp } from '../shared/count-up';
import { Ruler } from '../shared/ruler';

@Component({
  selector: 'nr-reason',
  imports: [CountUp, Reveal, Ruler],
  template: `
    <section>
      <div class="inner">
        <h2 class="t-big" nrReveal>
          Most savings apps show a number and a bar. A holiday and an emergency look the same, so the reason you started slips away.
          <strong>Nearo keeps the reason in front.</strong>
        </h2>
        <div class="study">
          <div class="why" nrReveal>
            <h3 class="t-sub">A reason you can see helps you save</h3>
            <p class="muted">
              In a three week study, people who worked with something they cared about raised their savings rate far more.
            </p>
          </div>
          <p class="t-small muted source">Klontz and others, 2019. 102 people.</p>
          <div class="result blue" nrReveal>
            <p class="t-number"><nr-count [value]="73" after="%" /></p>
            <nr-ruler [share]="0.73" />
            <p>Rise in savings rate, with a keepsake</p>
          </div>
          <div class="result" nrReveal style="--wait: 100ms">
            <p class="t-number"><nr-count [value]="22" after="%" /></p>
            <nr-ruler [share]="0.22" />
            <p>Rise with normal money lessons</p>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    section {
      padding: 150px var(--side);
    }
    h2 {
      max-width: 1000px;
    }
    .study {
      display: grid;
      grid-template-columns: 320fr 400fr 400fr;
      grid-template-rows: auto 1fr;
      gap: 12px 80px;
      margin-top: 96px;
    }
    .why {
      display: grid;
      gap: 12px;
    }
    .source {
      grid-area: 2 / 1;
    }
    .result {
      grid-row: span 2;
    }
    nr-ruler {
      max-width: 382px;
      margin: 17px 0 18px 1px;
    }
    .blue nr-ruler {
      color: var(--blue);
    }
    .result p + p,
    .result nr-ruler + p {
      font-size: 18px;
      line-height: 28px;
    }
    @media (max-width: 1240px) {
      section {
        padding-block: 120px;
      }
      .study {
        gap: 12px 40px;
        margin-top: 72px;
      }
    }
    @media (max-width: 900px) {
      .study {
        grid-template-columns: 1fr 1fr;
        grid-template-rows: none;
        gap: 40px;
      }
      .why {
        grid-column: 1 / -1;
        max-width: 480px;
      }
      .result {
        grid-row: 2;
      }
      .source {
        grid-area: 3 / 1 / auto / -1;
      }
    }
    @media (max-width: 767px) {
      section {
        padding-block: 88px;
      }
      .study {
        grid-template-columns: minmax(0, 1fr);
        gap: 48px;
        margin-top: 48px;
      }
      .why {
        gap: 8px;
      }
      .result,
      .source {
        grid-area: auto;
      }
      .source {
        order: 1;
      }
      nr-ruler {
        --tall: 23.3px;
        --short: 16.2px;
        --needle: 30.5px;
        --dot: 9px;
        max-width: none;
        margin-right: 6px;
        margin-bottom: 18px;
      }
    }
  `,
})
export class Reason {}
