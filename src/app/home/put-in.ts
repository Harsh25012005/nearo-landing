import { Component, signal } from '@angular/core';
import { Reveal } from '../core/reveal';
import { sheets } from './months';

@Component({
  selector: 'nr-put-in',
  imports: [Reveal],
  template: `
    <section class="section">
      <div class="inner split">
        <div class="text" nrReveal>
          <h2 class="t-title">Put in a little.<br /><strong>See the date move.</strong></h2>
          <p class="muted">The more you put in today, the sooner the goal is ready. You see the new date before you move any money.</p>
        </div>
        <div class="facts dates" role="group" aria-label="Choose an amount to see its date" nrReveal>
          @for (sheet of sheets; track sheet.name; let i = $index) {
            <button type="button" [attr.aria-pressed]="front() === i" (click)="front.set(i)">
              <span class="t-number">{{ sheet.ready }}</span>
              <span class="muted">With {{ sheet.amount }}</span>
            </button>
          }
        </div>
        <div class="panel" nrReveal style="--wait: 80ms">
          @for (sheet of sheets; track sheet.name; let i = $index) {
            <div class="sheet" [class.front]="front() === i" (click)="front.set(i)" aria-hidden="true">
              <p class="t-sub">
                <span>{{ sheet.name }}</span><span>{{ sheet.amount }}</span>
              </p>
              <div class="month">
                @for (day of week; track $index) {
                  <span class="t-small muted">{{ day }}</span>
                }
                @for (day of sheet.days; track day) {
                  <span class="t-label" [class.ready]="day === 1" [style.grid-column]="day === 1 ? sheet.gap + 1 : null">{{ day }}</span>
                }
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styleUrl: './put-in.css',
})
export class PutIn {
  protected readonly sheets = sheets;
  protected readonly week = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  protected readonly front = signal(1);
}
