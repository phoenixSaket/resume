import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, OnDestroy {

  year: number = 0;
  month: number = 0;
  days: number = 0;
  name: string = 'SAKET VERMA';

  /** Portrait stack; the name scramble drives its --p variable and the SVG displacement below. */
  @ViewChild('morph') private morph?: ElementRef<HTMLElement>;
  @ViewChild('displace') private displace?: ElementRef<SVGFEDisplacementMapElement>;
  @ViewChild('turbulence') private turbulence?: ElementRef<SVGFETurbulenceElement>;
  /** Which portrait the last scramble landed on: false = geometric, true = scribble. */
  private showingB = false;
  private timers: any[] = [];
  private readonly reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  /** 24x24 icon paths, Simple Icons (CC0). */
  readonly githubPath = 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12';
  readonly linkedinPath = 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z';

  ngOnInit(): void {
    const date = this.calculateDate(new Date(2020, 0, 6));

    this.year = Math.floor(date);
    this.month = Math.floor((date - this.year) * 12);
    this.days = Math.ceil((((date - this.year) * 12) - this.month) * this.getDaysInMonth());

    this.namingFunction();
  }

  getDaysInMonth(): number {
    const date = new Date();
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  }

  calculateDate(date: Date) {
    const differenceInYears = Date.now() - date.getTime();
    const dateCheck = differenceInYears / (1000 * 365 * 3600 * 24);
    return dateCheck;
  }

  /** Opens the resume PDF in a new tab (cross-origin, so the browser ignores a download attribute anyway). */
  downloadResume() {
    window.open('https://phoenixsaket.github.io/saket-resume/Saket_Verma.pdf', '_blank', 'noopener');
  }

  /**
   * Scrambles the name until each letter locks into "SAKET VERMA" (about 1.3s), then waits 5s and repeats.
   * Each run also morphs the portrait to the other drawing, in step with the letters:
   * the morph is complete on the same tick the last letter lands.
   */
  namingFunction() {
    let iteration = 0;
    const letters: string = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    const nameLetters: string[] = this.name.split("");
    const toB = !this.showingB;
    this.timers = this.timers.slice(-2); // keep only the live interval/timeout handles

    const interval = setInterval(() => {
      this.name = this.name
        .split("")
        .map((letter, index) => {
          if (index < iteration) {
            return nameLetters[index];
          }

          return letters[Math.floor(Math.random() * letters.length)]
        })
        .join("");

      const done = iteration >= this.name.length;
      this.updateMorph(Math.min(1, iteration / this.name.length), toB, done);

      if (done) {
        clearInterval(interval);
        this.showingB = toB;
        this.timers.push(setTimeout(() => this.namingFunction(), 5000));
      }

      iteration += 1 / 4;
    }, 30);
    this.timers.push(interval);
  }

  /**
   * progress 0..1 of the scramble. The drawing crossfades to the other style while a soft displacement
   * (peaking mid-way, max ~7px) makes the lines flow, so it reads as one drawing changing style rather
   * than a cut between two images. At rest the filter is removed, so it costs nothing.
   */
  private updateMorph(progress: number, toB: boolean, done: boolean) {
    const el = this.morph?.nativeElement;
    if (!el) return;
    const eased = progress * progress * (3 - 2 * progress); // smoothstep
    el.style.setProperty('--p', String(toB ? eased : 1 - eased));
    const animate = !done && !this.reducedMotion;
    el.classList.toggle('morphing', animate);
    if (!animate) return;
    const wave = Math.sin(progress * Math.PI);
    this.displace?.nativeElement.setAttribute('scale', (wave * 7).toFixed(2));
    // Drift the noise slowly so the ripple flows instead of jittering.
    const fx = 0.010 + progress * 0.004, fy = 0.016 - progress * 0.004;
    this.turbulence?.nativeElement.setAttribute('baseFrequency', `${fx.toFixed(4)} ${fy.toFixed(4)}`);
  }

  ngOnDestroy() {
    this.timers.forEach(t => { clearInterval(t); clearTimeout(t); });
  }

}
