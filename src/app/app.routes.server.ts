import { RenderMode, ServerRoute } from '@angular/ssr';

/** Every page is made into plain HTML at build time, so any static host can serve it. */
export const serverRoutes: ServerRoute[] = [{ path: '**', renderMode: RenderMode.Prerender }];
