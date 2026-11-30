import { animate, style, transition, trigger } from '@angular/animations';
import { Component } from '@angular/core';
import { PROJECTS, Project } from '../shared/projects';

/** large = 2x2 tile, wide = 2x1 tile; both show the detailed text. small = 1x1 with the short text. */
export type CardSize = 'large' | 'wide' | 'small';

interface ProjectCard extends Project {
  size: CardSize;
}

/**
 * Tile sizes for the bento grid. With PROJECTS in its current order these fill
 * 4 columns x 6 rows (and 2 columns) with no gaps; recheck if projects are added or reordered.
 */
const CARD_SIZES: Record<string, CardSize> = {
  'mac-companion': 'large',
  'digital-twin': 'large',
  'receipter': 'wide',
  'token-meter': 'wide',
  'bill-printer': 'wide',
  'viva-farms': 'wide',
};

@Component({
  selector: 'app-work',
  templateUrl: './work.component.html',
  styleUrls: ['./work.component.scss'],
  animations: [
    trigger('openClose', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('200ms', style({ opacity: 1 })),
      ]),
      transition(':leave', [
        animate('300ms', style({ opacity: 0 }))
      ]),
    ]),
  ]
})
export class WorkComponent {

  public projects: ProjectCard[] = PROJECTS.map(p => ({ ...p, size: CARD_SIZES[p.slug] ?? 'small' }));

}
