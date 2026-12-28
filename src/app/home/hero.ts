import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Phone } from '../shared/phone';

@Component({
  selector: 'nr-hero',
  imports: [Phone, RouterLink],
  template: `
    <section>
      <div class="inner row">
        <h1 class="t-hero enter">See how <strong>near</strong><br />you are.</h1>
        <div class="enter" style="--wait: 90ms">
          <p class="muted">
            Nearo is a savings app for the trip, the flat and the rainy day. It shows how far you have come and how little is left.
          </p>
          <div class="actions">
            <a class="btn main" routerLink="/app">Try the app</a>
            <a class="btn" routerLink="/" fragment="dial"
              ><span class="from-tablet">See how it works</span><span class="to-phone">How it works</span></a
            >
          </div>
        </div>
      </div>
      <div class="inner window enter" style="--wait: 160ms">
        <div class="phones">
          <nr-phone class="side" screen="all" [soon]="true" alt="All goals in the app: four goals with ₹3,20,300 saved" />
          <nr-phone class="front" screen="goal" [soon]="true" alt="The first screen: saving for Pangong, ₹63,000 of ₹90,000, 70% there" />
          <nr-phone class="side last" screen="story" [soon]="true" alt="The story of a goal: money put in over six months" />
        </div>
      </div>
    </section>
  `,
  styles: `
    section {
      padding: 152px var(--side) 40px;
    }
    .row {
      display: flex;
      justify-content: space-between;
      align-items: end;
      gap: 40px;
    }
    .row > div {
      flex: 0 1 420px;
    }
    .actions {
      margin-top: 22px;
    }
    .window {
      height: 520px;
      margin-top: 56px;
      overflow: hidden;
      border-radius: var(--panel);
      background: var(--pale-window);
    }
    .phones {
      display: flex;
      justify-content: center;
      gap: 30px;
      padding-top: 56px;
    }
    nr-phone {
      flex: none;
      width: 270px;
      animation: rise 1.2s var(--ease) both 0.35s;
    }
    .side {
      width: 250px;
      margin-top: 54px;
      animation-delay: 0.5s;
    }
    .last {
      animation-delay: 0.62s;
    }
    @keyframes rise {
      from {
        transform: translateY(180px);
      }
    }
    @media (max-width: 900px) {
      .row {
        display: grid;
        gap: 20px;
      }
      .row > div {
        max-width: 480px;
      }
      .phones {
        gap: 16px;
      }
      nr-phone {
        width: 220px;
      }
      .side {
        width: 200px;
      }
      .window {
        height: 460px;
      }
    }
    @media (max-width: 767px) {
      section {
        padding: 112px var(--side) 0;
      }
      .row {
        gap: 16px;
      }
      .actions {
        margin-top: 20px;
      }
      .window {
        width: auto;
        height: 400px;
        margin: 36px -4px 0;
        border-radius: 40px;
      }
      /* The two side phones stand partly behind the front one */
      .phones {
        gap: 0;
        padding-top: 40px;
      }
      nr-phone {
        width: 200px;
      }
      .front {
        position: relative;
        z-index: 1;
      }
      .side {
        width: 168px;
        margin: 44px -27px 0 0;
      }
      .last {
        margin: 44px 0 0 -27px;
      }
    }
  `,
})
export class Hero {}
