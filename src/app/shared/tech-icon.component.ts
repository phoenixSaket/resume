import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { techIconPath } from './tech-icons';

/**
 * Shows a technology as its Simple Icons glyph, or as a small text chip when no icon exists.
 * Used by the Work cards and the About skills grid.
 */
@Component({
  selector: 'app-tech-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg *ngIf="path; else chip" class="tech-svg" viewBox="0 0 24 24" role="img"
      [attr.aria-label]="name" [style.width.px]="size" [style.height.px]="size">
      <title>{{ name }}</title>
      <path [attr.d]="path"></path>
    </svg>
    <ng-template #chip>
      <span class="tech-chip" role="img" [attr.aria-label]="name" [attr.title]="name">{{ name }}</span>
    </ng-template>
  `,
  styles: [`
    :host { display: inline-flex; align-items: center; }
    .tech-svg { fill: var(--accent); display: block; }
    .tech-chip {
      font-size: 11px; line-height: 1; padding: 4px 6px; white-space: nowrap;
      color: var(--accent); border: 1px solid var(--accent); border-radius: 4px;
    }
  `],
})
export class TechIconComponent {
  @Input({ required: true }) name = '';
  @Input() size = 22;

  get path(): string | undefined {
    return techIconPath(this.name);
  }
}
