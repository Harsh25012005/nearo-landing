import { Component, computed, input } from '@angular/core';

/** Line icons from the design, on a 24 grid. */
const icons = {
  lake: 'M3 17.5 9 8l4 6 2.5-3.5 5.5 7M3 20.5h18',
  rain: 'M12 3.5v2M12 13v5.5a2 2 0 0 1-4 0M3.5 13a8.5 8.5 0 0 1 17 0h-17Z',
  flat: 'm4 11.5 8-7 8 7M6 10v9.5h12V10M10 19.5v-5h4v5',
  bass: 'M9.5 17.5v-12l9-2v12M9.5 17.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0ZM18.5 15.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z',
  close: 'm6 6 12 12M18 6 6 18',
} as const;

export type IconName = keyof typeof icons;

@Component({
  selector: 'nr-icon',
  template: `
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
      <path [attr.d]="path()" stroke-width="1.7" />
    </svg>
  `,
  styles: `
    :host {
      display: block;
      flex: none;
      width: var(--icon, 24px);
      height: var(--icon, 24px);
    }
    svg {
      width: 100%;
      height: 100%;
    }
  `,
})
export class Icon {
  readonly name = input.required<IconName>();
  protected readonly path = computed(() => icons[this.name()]);
}
