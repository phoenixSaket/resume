import { AfterViewInit, Component } from '@angular/core';
import { Router } from '@angular/router';
import { SECTIONS, Section, SectionScrollService } from '../shared/section-scroll.service';

/** The one-page resume: every section, in order. Routed at '/'. */
@Component({
  selector: 'app-main-page',
  template: `
    <app-home></app-home>
    <app-about id="about"></app-about>
    <app-work id="work"></app-work>
    <app-experience id="experience"></app-experience>
    <app-education id="education"></app-education>
    <app-contact id="contact"></app-contact>
  `,
  styles: [':host { display: contents; }'],
})
export class MainPageComponent implements AfterViewInit {
  /** Section requested by the navigation that opened this page (menu or "All projects" on a project page). */
  private readonly requested?: Section;
  /** Old shared links such as /#work still land on their section, without animation. */
  private readonly fragment?: Section;

  constructor(router: Router, private sections: SectionScrollService) {
    const nav = router.getCurrentNavigation();
    const state = nav?.extras.state?.['section'];
    if (SECTIONS.includes(state)) this.requested = state;
    const fragment = nav?.finalUrl?.fragment ?? router.parseUrl(router.url).fragment;
    if (fragment && SECTIONS.includes(fragment as Section)) this.fragment = fragment as Section;
  }

  ngAfterViewInit() {
    // Wait a frame so router scroll restoration (to the top) has run first.
    if (this.requested) setTimeout(() => this.sections.scrollTo(this.requested!), 50);
    else if (this.fragment) setTimeout(() => this.sections.scrollTo(this.fragment!, false), 50);
  }
}
