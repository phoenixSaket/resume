import { AfterViewInit, Component, ElementRef, HostListener, OnDestroy, QueryList, ViewChildren } from '@angular/core';
import { Subscription } from 'rxjs';
import { Section, SectionScrollService } from '../shared/section-scroll.service';

interface NavLink {
  section: Section;
  text: string;
  icon: string;
}

@Component({
  selector: 'app-navigation',
  templateUrl: './navigation.component.html',
  styleUrls: ['./navigation.component.scss']
})
export class NavigationComponent implements AfterViewInit, OnDestroy {
  public readonly links: NavLink[] = [
    { section: 'home', text: 'Home', icon: 'home' },
    { section: 'about', text: 'About', icon: 'person' },
    { section: 'work', text: 'Work', icon: 'business_center' },
    { section: 'experience', text: 'Experience', icon: 'laptop_mac' },
    { section: 'education', text: 'Education', icon: 'school' },
    { section: 'contact', text: 'Contact', icon: 'email' },
  ];

  public active: Section | null = 'home';
  public menuOpen = false;
  /** Position of the sliding glass highlight behind the active link (desktop pill). */
  public indicator = { left: 0, width: 0, visible: false };

  @ViewChildren('pillLink') private pillLinks!: QueryList<ElementRef<HTMLElement>>;
  private sub?: Subscription;

  constructor(private scroll: SectionScrollService) { }

  ngAfterViewInit() {
    this.sub = this.scroll.active$.subscribe(section => {
      this.active = section;
      // Measure after the active class (and its label) has rendered.
      setTimeout(() => this.moveIndicator());
    });
  }

  @HostListener('window:resize')
  moveIndicator() {
    const i = this.links.findIndex(l => l.section === this.active);
    const el = i >= 0 ? this.pillLinks?.get(i)?.nativeElement : undefined;
    this.indicator = el
      ? { left: el.offsetLeft, width: el.offsetWidth, visible: true }
      : { ...this.indicator, visible: false };
  }

  select(link: NavLink, event: Event) {
    event.preventDefault();
    this.setMenu(false);
    this.scroll.go(link.section);
  }

  setMenu(open: boolean) {
    this.menuOpen = open;
    document.body.style.overflow = open ? 'hidden' : '';
  }

  @HostListener('document:keydown.escape')
  closeMenu() {
    if (this.menuOpen) this.setMenu(false);
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
    document.body.style.overflow = '';
  }
}
