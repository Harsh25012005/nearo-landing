import { Component, computed, input, signal } from '@angular/core';
import { onSeen } from '../core/reveal';
import { rulerMarks } from './marks';

/** A ruler that fills up to a marker when it scrolls into view. Colours come from CSS. */
@Component({
  selector: 'nr-ruler',
  template: `
    @for (part of ['rest', 'done']; track part) {
      <div [class]="part">
        @for (mark of marks(); track mark.x) {
          <i [class.tall]="mark.tall" [style.--at]="mark.x / 100"></i>
        }
      </div>
    }
    <b></b>
  `,
  styles: `
    :host {
      --w: 2px;
      --tall: 26px;
      --short: 18px;
      --needle: 34px;
      --needle-w: 3px;
      --dot: 10px;
      position: relative;
      display: block;
      height: calc(var(--needle) + var(--dot) / 2);
      color: var(--ink);
    }
    div {
      position: absolute;
      inset: 0;
    }
    i {
      position: absolute;
      left: calc(var(--at) * (100% - var(--w)));
      bottom: 0;
      width: var(--w);
      height: var(--short);
      border-radius: var(--w);
      background: currentColor;
    }
    .tall {
      height: var(--tall);
    }
    .rest {
      color: var(--line);
    }
    /* The coloured marks lie over the grey ones and are cut off at the marker */
    .done {
      clip-path: inset(0 calc(100% - var(--share) * 100%) 0 0);
      transition: clip-path 1.4s var(--ease) var(--wait, 0ms);
    }
    b {
      position: absolute;
      inset-block: 0;
      left: calc(var(--share) * (100% - var(--w)));
      transition: left 1.4s var(--ease) var(--wait, 0ms);
    }
    b::before,
    b::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: calc(var(--w) / 2);
      width: var(--needle-w);
      height: var(--needle);
      border-radius: var(--needle-w);
      background: currentColor;
      translate: -50% 0;
    }
    b::after {
      bottom: auto;
      top: 0;
      width: var(--dot);
      height: var(--dot);
      border-radius: 50%;
      background: var(--dot-color, currentColor);
    }
    /* The full width ruler shows half as many marks on a phone */
    :host(.long) {
      --tall: 44.6px;
      --short: 28.8px;
      --needle: 68px;
      --needle-w: 4px;
      --dot: 16px;
      --dot-color: var(--peach);
    }
    @media (max-width: 767px) {
      :host(.long) {
        --tall: 32.2px;
        --short: 20.8px;
        --needle: 47px;
        --dot: 14px;
      }
      :host(.long) i:nth-child(even) {
        display: none;
      }
      :host(.long) i:nth-child(20n + 11) {
        height: var(--short);
      }
    }
    :host(.waiting) .done {
      clip-path: inset(0 100% 0 0);
    }
    :host(.waiting) b {
      left: 0;
    }
  `,
  host: { 'aria-hidden': 'true', '[class.waiting]': 'waiting()', '[style.--share]': 'share()' },
})
export class Ruler {
  readonly share = input.required<number>();
  readonly count = input(51);
  readonly tallEvery = input(5);
  protected readonly marks = computed(() => rulerMarks(this.count(), this.tallEvery()));
  protected readonly waiting = signal(false);

  constructor() {
    onSeen(
      () => this.waiting.set(false),
      0.5,
      () => this.waiting.set(true),
    );
  }
}
