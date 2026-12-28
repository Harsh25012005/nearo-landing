import { DestroyRef, Directive, ElementRef, afterNextRender, inject, signal } from '@angular/core';

/** Calls `seen` once, when the element first scrolls into view. `before` runs first, in the browser only. */
export function onSeen(seen: () => void, amount = 0.15, before?: () => void): void {
  const host = inject<ElementRef<HTMLElement>>(ElementRef);
  const destroyRef = inject(DestroyRef);
  afterNextRender(() => {
    before?.();
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        seen();
      },
      { threshold: amount },
    );
    observer.observe(host.nativeElement);
    destroyRef.onDestroy(() => observer.disconnect());
  });
}

/** Fades a part in when it scrolls into view. The look is in styles.css. */
@Directive({ selector: '[nrReveal]', host: { '[class.in]': 'seen()' } })
export class Reveal {
  protected readonly seen = signal(false);
  constructor() {
    onSeen(() => this.seen.set(true));
  }
}
