import { Component } from '@angular/core';
import { NAV_DURATION_MS, NAV_EASE_CSS } from './shared/section-scroll.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'resume';

  constructor() {
    // CSS transitions read the same duration and easing as the scripted page scroll.
    const root = document.documentElement.style;
    root.setProperty('--nav-ms', `${NAV_DURATION_MS}ms`);
    root.setProperty('--nav-ease', NAV_EASE_CSS);
  }
}
