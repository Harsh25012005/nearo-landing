import { Component } from '@angular/core';
import { Nav } from '../layout/nav';
import { Dial } from './dial';
import { Goals } from './goals';
import { Hero } from './hero';
import { LastCall } from './last-call';
import { LeftOut } from './left-out';
import { NearlyThere } from './nearly-there';
import { PutIn } from './put-in';
import { Questions } from './questions';
import { Reason } from './reason';
import { Story } from './story';

@Component({
  selector: 'nr-home',
  imports: [Dial, Goals, Hero, LastCall, LeftOut, Nav, NearlyThere, PutIn, Questions, Reason, Story],
  template: `
    <a class="skip t-label" href="#main" (click)="skip($event, main)">Skip to content</a>
    <nr-nav />
    <main #main id="main" tabindex="-1">
      <nr-hero />
      <nr-reason />
      <nr-dial id="dial" />
      <nr-put-in id="put-in" />
      <nr-goals id="goals" />
      <nr-story id="story" />
      <nr-nearly-there />
      <nr-left-out />
      <nr-questions id="questions" />
    </main>
    <nr-last-call />
  `,
  styles: `
    main {
      outline: none;
    }
    main > *,
    nr-last-call {
      display: block;
    }
    .skip {
      position: fixed;
      z-index: 20;
      top: 8px;
      left: 50%;
      transform: translate(-50%, -200%);
      padding: 12px 20px;
      border-radius: 999px;
      background: var(--ink);
      color: #fff;
    }
    .skip:focus {
      transform: translate(-50%, 0);
    }
  `,
})
export class HomePage {
  protected skip(event: Event, main: HTMLElement): void {
    event.preventDefault();
    main.focus();
  }
}
