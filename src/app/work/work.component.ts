import { AfterViewInit, Component, ElementRef, OnDestroy, QueryList, ViewChildren } from '@angular/core';
import { PROJECTS, Project } from '../shared/projects';

/** large = 2x2 tile, wide = 2x1 tile; both show the detailed text. small = 1x1 with the short text. */
export type CardSize = 'large' | 'wide' | 'small';

interface ProjectCard extends Project {
  size: CardSize;
}

/**
 * Tile sizes for the bento grid. With PROJECTS in its current order these fill
 * 4 columns x 7 rows (and 2 columns) with no gaps; recheck if projects are added or reordered.
 */
const CARD_SIZES: Record<string, CardSize> = {
  'mac-companion': 'large',
  'digital-twin': 'large',
  'receipter': 'wide',
  'token-meter': 'wide',
  'bill-printer': 'wide',
  'inkstead': 'wide',
  'viva-farms': 'wide',
};

@Component({
  selector: 'app-work',
  templateUrl: './work.component.html',
  styleUrls: ['./work.component.scss']
})
export class WorkComponent implements AfterViewInit, OnDestroy {

  public projects: ProjectCard[] = PROJECTS.map(p => ({ ...p, size: CARD_SIZES[p.slug] ?? 'small' }));

  @ViewChildren('card') private cards!: QueryList<ElementRef<HTMLElement>>;
  private observer?: IntersectionObserver;

  /**
   * Cards fade and rise into place the first time they scroll into view. Without IntersectionObserver
   * (or with reduced motion, handled in the stylesheet) nothing is hidden, so content is never lost.
   */
  ngAfterViewInit(): void {
    if (typeof IntersectionObserver === 'undefined') return;
    this.observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          this.observer?.unobserve(entry.target);
        }
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    this.cards.forEach(card => {
      card.nativeElement.classList.add('reveal');
      this.observer?.observe(card.nativeElement);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
