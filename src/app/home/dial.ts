import { Component, signal } from '@angular/core';
import { Reveal, onSeen } from '../core/reveal';
import { CountUp } from '../shared/count-up';
import { dial, dialMarks, dialPoint } from '../shared/marks';

@Component({
  selector: 'nr-dial',
  imports: [CountUp, Reveal],
  template: `
    <section>
      <div class="inner window" nrReveal>
        <h2 class="t-title">A dial, not a bar</h2>
        <p class="how">
          It works like a fuel gauge. The solid line is what you have saved. The dotted line is what is left. You see the distance before
          you read the amount.
        </p>
        <div class="dial" [class.waiting]="waiting()">
          <svg viewBox="70 320 1140 345" aria-hidden="true" fill="none" stroke="#fff" stroke-linecap="round">
            @for (mark of marks; track mark.share) {
              <line
                [attr.x1]="mark.x1"
                [attr.y1]="mark.y1"
                [attr.x2]="mark.x2"
                [attr.y2]="mark.y2"
                [attr.stroke-width]="mark.tall ? 2.4 : 1.6"
                [attr.opacity]="mark.share > share ? 0.45 : 1"
              />
            }
            <path class="left" [attr.d]="left" stroke-width="4.5" />
            <path class="saved" [attr.d]="saved" stroke-width="8" pathLength="1" />
            <circle [attr.cx]="start[0]" [attr.cy]="start[1]" r="10" fill="#fff" stroke="none" />
            <circle [attr.cx]="end[0]" [attr.cy]="end[1]" r="8" fill="#fff" stroke="none" />
            <circle class="knob" [attr.cx]="now[0]" [attr.cy]="now[1]" r="18" fill="#fff" stroke="var(--peach)" stroke-width="10" />
          </svg>
          <div class="amount">
            <p class="from-tablet">Saved for Pangong</p>
            <p class="t-hero"><nr-count [value]="63000" before="₹" /></p>
            <p><nr-count [value]="share * 100" after="% there" /></p>
          </div>
        </div>
        <dl>
          @for (item of values; track item[0]) {
            <div>
              <dt class="t-small">{{ item[0] }}</dt>
              <dd class="t-sub">{{ item[1] }}</dd>
            </div>
          }
        </dl>
      </div>
    </section>
  `,
  styleUrl: './dial.css',
})
export class Dial {
  protected readonly share = 0.7;
  protected readonly marks = dialMarks();
  protected readonly start = dialPoint(0);
  protected readonly now = dialPoint(this.share);
  protected readonly end = dialPoint(1);
  protected readonly saved = this.arc(this.start, this.now);
  protected readonly left = this.arc(this.start, this.end);
  protected readonly values = [
    ['To go', '₹27,000'],
    ['Each month', '₹4,500'],
    ['Ready by', '1 June'],
  ];
  protected readonly waiting = signal(false);

  constructor() {
    onSeen(
      () => this.waiting.set(false),
      0.35,
      () => this.waiting.set(true),
    );
  }

  private arc(from: number[], to: number[]): string {
    return `M${from.join(' ')}A${dial.radius} ${dial.radius} 0 0 1 ${to.join(' ')}`;
  }
}
