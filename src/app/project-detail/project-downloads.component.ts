import { Component, ElementRef, Input, ViewChild } from '@angular/core';
import { LatestBuild } from '../shared/latest-build.service';
import { DownloadFile, ProjectDownload } from '../shared/projects';

/** Download section of a project page: one tile per platform with its files and setup steps. */
@Component({
  selector: 'app-project-downloads',
  templateUrl: './project-downloads.component.html',
  styleUrls: ['./project-downloads.component.scss'],
})
export class ProjectDownloadsComponent {
  @Input({ required: true }) projectTitle = '';
  @Input({ required: true }) downloads: ProjectDownload[] = [];

  /** Owner and name of the repository with the builds, for the link used when a file is not found. */
  @Input() repo?: string;
  /** Undefined while GitHub is being asked. */
  @Input() build?: LatestBuild;

  @ViewChild('section', { static: true }) private section!: ElementRef<HTMLElement>;

  /** The newest file, or GitHub's page for the latest release: never a link to an old version. */
  url(file: DownloadFile): string {
    return file.url ?? this.latest(file)?.url ?? `https://github.com/${this.repo}/releases/latest`;
  }

  size(file: DownloadFile): string {
    const bytes = this.latest(file)?.size;
    if (!bytes) return '';
    const mb = bytes / 1024 / 1024;
    return `${mb < 10 ? mb.toFixed(1) : Math.round(mb)} MB`;
  }

  private latest(file: DownloadFile) {
    return this.build?.files.find(f => f.name.endsWith(file.asset));
  }

  /** Scrolls here and moves focus too, so keyboard and screen reader users land in the section. */
  focus() {
    const el = this.section.nativeElement;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    el.focus({ preventScroll: true });
  }
}
