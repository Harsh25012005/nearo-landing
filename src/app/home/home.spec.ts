import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { menu } from '../core/links';
import { dialMarks, dialPoint, rulerMarks } from '../shared/marks';
import { HomePage } from './home';
import { monthSheet, sheets } from './months';

class NoObserver {
  observe() {}
  disconnect() {}
}
(globalThis as Record<string, unknown>)['IntersectionObserver'] ??= NoObserver;
globalThis.matchMedia ??= (() => ({ matches: true, addEventListener() {}, removeEventListener() {} })) as unknown as typeof matchMedia;

describe('marks', () => {
  it('spaces ruler marks evenly, with a tall one every fifth', () => {
    const marks = rulerMarks(51, 5);
    expect(marks[0].x).toBe(0);
    expect(marks[50].x).toBe(100);
    expect(marks.filter((m) => m.tall)).toHaveLength(11);
  });
  it('puts the dial where the design has it', () => {
    expect(dialPoint(0)).toEqual([115.7, 642.9]);
    expect(dialPoint(0.7)).toEqual([879.7, 416.6]);
    expect(dialPoint(1)).toEqual([1164.3, 642.9]);
    expect(dialMarks()).toHaveLength(81);
  });
});

describe('month sheets', () => {
  it('starts each month on the right weekday', () => {
    const [june, may] = sheets;
    expect([june.gap, june.days.length]).toEqual([1, 30]); // Tuesday
    expect([may.gap, may.days.length]).toEqual([5, 31]); // Saturday
  });
  it('knows leap years', () => {
    expect(monthSheet('February', 2028, 2, '').days).toHaveLength(29);
  });
});

describe('landing page', () => {
  async function page() {
    await TestBed.configureTestingModule({ imports: [HomePage], providers: [provideRouter([])] }).compileComponents();
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    return { fixture, root: fixture.nativeElement as HTMLElement };
  }

  it('has one main heading and a section for every menu link', async () => {
    const { root } = await page();
    expect(root.querySelectorAll('h1')).toHaveLength(1);
    for (const item of menu) expect(root.querySelector('#' + item.id), item.label).not.toBeNull();
  });

  it('brings the chosen month to the front', async () => {
    const { fixture, root } = await page();
    const front = () => root.querySelector('.sheet.front p span')?.textContent;
    expect(front()).toBe('May');
    root.querySelector<HTMLButtonElement>('.dates button')!.click();
    await fixture.whenStable();
    expect(front()).toBe('June');
  });

  it('opens one answer at a time', async () => {
    const { fixture, root } = await page();
    const questions = [...root.querySelectorAll<HTMLButtonElement>('nr-questions button')];
    questions[2].click();
    await fixture.whenStable();
    expect(questions.map((q) => q.getAttribute('aria-expanded'))).toEqual(['false', 'false', 'true', 'false', 'false']);
  });
});
