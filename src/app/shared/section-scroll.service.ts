import { Injectable, NgZone } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { BehaviorSubject, filter } from 'rxjs';

/**
 * One duration and easing for every navigation motion: the page scroll and the
 * menu's sliding indicator use the same values, so they start and land together.
 * styles.scss mirrors these as --nav-ms and --nav-ease; AppComponent writes them at startup.
 */
export const NAV_DURATION_MS = 700;
/** CSS equivalent of easeInOutCubic below. */
export const NAV_EASE_CSS = 'cubic-bezier(0.65, 0, 0.35, 1)';
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export const SECTIONS = ['home', 'about', 'work', 'experience', 'education', 'contact'] as const;
export type Section = typeof SECTIONS[number];

@Injectable({ providedIn: 'root' })
export class SectionScrollService {
  /** The section the menu highlights. Null on pages without sections (project pages). */
  readonly active$ = new BehaviorSubject<Section | null>('home');

  /** True after a menu jump, until the user scrolls by hand. */
  private pinned = false;
  private frame = 0;
  private onMainPage = true;

  constructor(private router: Router, private zone: NgZone) {
    this.router.events.pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd)).subscribe(e => {
      this.onMainPage = this.router.parseUrl(e.urlAfterRedirects).root.children['primary'] === undefined;
      if (!this.onMainPage) this.active$.next(null);
      else this.spy();
    });
    this.zone.runOutsideAngular(() => {
      window.addEventListener('scroll', () => this.spy(), { passive: true });
      // Any manual scroll input hands the highlight back to the scroll position (and stops a running jump).
      for (const type of ['wheel', 'touchstart', 'keydown', 'mousedown']) {
        window.addEventListener(type, () => {
          if (!this.pinned) return;
          this.pinned = false;
          cancelAnimationFrame(this.frame);
        }, { passive: true });
      }
    });
  }

  /**
   * Scrolls to a section over exactly NAV_DURATION_MS. Leaves the URL alone.
   * From a project page it opens the main page first, then scrolls.
   */
  go(section: Section) {
    if (!this.onMainPage) {
      this.router.navigate(['/'], { state: { section } });
      return;
    }
    this.scrollTo(section);
  }

  /** Called by the main page once its sections exist. */
  scrollTo(section: Section, animate = true) {
    if (this.sectionTop(section) === null) return;
    this.zone.run(() => this.active$.next(section));
    // Keep this section highlighted until the user scrolls by hand: the last section
    // may never reach the top of the viewport, which would otherwise flip the highlight back.
    this.pinned = true;
    cancelAnimationFrame(this.frame);
    if (!animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.scrollTo({ top: this.sectionTop(section)!, behavior: 'instant' as ScrollBehavior });
      return;
    }
    const start = window.scrollY;
    const t0 = performance.now();
    this.zone.runOutsideAngular(() => {
      const step = (now: number) => {
        const t = Math.min(1, (now - t0) / NAV_DURATION_MS);
        // Re-measure every frame: lazy images above the target can still be loading.
        const target = this.sectionTop(section) ?? start;
        window.scrollTo({ top: start + (target - start) * easeInOutCubic(t), behavior: 'instant' as ScrollBehavior });
        if (t < 1) this.frame = requestAnimationFrame(step);
      };
      this.frame = requestAnimationFrame(step);
    });
  }

  private sectionTop(section: Section): number | null {
    if (section === 'home') return 0;
    const el = document.getElementById(section);
    if (!el) return null;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    return Math.max(0, Math.min(max, el.getBoundingClientRect().top + window.scrollY));
  }

  /** Highlights the section under the upper third of the viewport while the user scrolls. */
  private spy() {
    if (this.pinned || !this.onMainPage) return;
    const line = window.innerHeight / 3;
    let current: Section = 'home';
    for (const s of SECTIONS) {
      const el = s === 'home' ? null : document.getElementById(s);
      if (el && el.getBoundingClientRect().top <= line) current = s;
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = 'contact';
    if (current !== this.active$.value) this.zone.run(() => this.active$.next(current));
  }
}
