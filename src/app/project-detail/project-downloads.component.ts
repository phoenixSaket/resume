import { Component, ElementRef, Input, ViewChild } from '@angular/core';
import { ProjectDownload } from '../shared/projects';

/** Download section of a project page: one tile per platform with its files and setup steps. */
@Component({
  selector: 'app-project-downloads',
  templateUrl: './project-downloads.component.html',
  styleUrls: ['./project-downloads.component.scss'],
})
export class ProjectDownloadsComponent {
  @Input({ required: true }) projectTitle = '';
  @Input({ required: true }) downloads: ProjectDownload[] = [];

  @ViewChild('section', { static: true }) private section!: ElementRef<HTMLElement>;

  /** Scrolls here and moves focus too, so keyboard and screen reader users land in the section. */
  focus() {
    const el = this.section.nativeElement;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    el.focus({ preventScroll: true });
  }
}
