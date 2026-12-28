import { Component, DestroyRef, computed, effect, inject, input, signal } from '@angular/core';
import { onSeen } from '../core/reveal';

/** Shows a number that counts up once, and glides when its value changes. */
@Component({
  selector: 'nr-count',
  template: `<span aria-hidden="true">{{ text() }}</span
    ><span class="sr-only">{{ final() }}</span>`,
})
export class CountUp {
  readonly value = input.required<number>();
  readonly before = input('');
  readonly after = input('');
  readonly decimals = input(0);

  /** Null until something moves, so the ready-made page already has the right number. */
  private readonly shown = signal<number | null>(null);
  private readonly started = signal(false);
  private frame = 0;

  protected readonly text = computed(() => this.format(this.shown() ?? this.value()));
  protected readonly final = computed(() => this.format(this.value()));

  constructor() {
    onSeen(() => {
      this.shown.set(this.value() * 0.8);
      this.started.set(true);
    });
    effect(() => {
      const to = this.value();
      if (this.started()) this.glide(to);
    });
    inject(DestroyRef).onDestroy(() => this.frame && cancelAnimationFrame(this.frame));
  }

  private glide(to: number): void {
    cancelAnimationFrame(this.frame);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return this.shown.set(to);
    let start = 0;
    let from: number | null = null;
    const tick = (now: number) => {
      start ||= now;
      from ??= this.shown() ?? to;
      const t = Math.min(1, (now - start) / 900);
      this.shown.set(from + (to - from) * (1 - (1 - t) ** 4));
      if (t < 1) this.frame = requestAnimationFrame(tick);
    };
    this.frame = requestAnimationFrame(tick);
  }

  private format(value: number): string {
    const digits = this.decimals();
    const number = value.toLocaleString('en-IN', { minimumFractionDigits: digits, maximumFractionDigits: digits });
    return this.before() + number + this.after();
  }
}
