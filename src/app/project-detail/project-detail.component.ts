import { Component, ElementRef, HostListener, OnDestroy, ViewChild } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { PROJECTS, Project, findProject, projectImages } from '../shared/projects';
import { ProjectDownloadsComponent } from './project-downloads.component';
import { LatestBuild, LatestBuildService } from '../shared/latest-build.service';
import { SectionScrollService } from '../shared/section-scroll.service';

@Component({
  selector: 'app-project-detail',
  templateUrl: './project-detail.component.html',
  styleUrls: ['./project-detail.component.scss'],
})
export class ProjectDetailComponent implements OnDestroy {
  project?: Project;
  previous?: Project;
  next?: Project;
  images: string[] = [];
  /** The newest published build; undefined until GitHub answers. */
  build?: LatestBuild;

  /** Index of the screenshot open in the full-screen viewer, or null when it is closed. */
  viewerIndex: number | null = null;
  canScrollBack = false;
  canScrollForward = false;

  @ViewChild(ProjectDownloadsComponent) downloadsSection?: ProjectDownloadsComponent;

  private track?: ElementRef<HTMLElement>;
  @ViewChild('track') set trackRef(ref: ElementRef<HTMLElement> | undefined) {
    this.track = ref;
    // Wait for the images to lay out before measuring.
    setTimeout(() => this.updateArrows());
  }

  private readonly defaultTitle: string;
  private readonly sub: Subscription;

  constructor(route: ActivatedRoute, private router: Router, private title: Title, private sections: SectionScrollService,
    private latestBuild: LatestBuildService) {
    this.defaultTitle = title.getTitle();
    this.sub = route.paramMap.subscribe(params => this.load(params.get('slug')));
  }

  private load(slug: string | null) {
    const project = findProject(slug);
    if (!project) {
      this.router.navigate(['/'], { state: { section: 'work' }, replaceUrl: true });
      return;
    }
    const i = PROJECTS.indexOf(project);
    this.project = project;
    this.previous = PROJECTS[i - 1];
    this.next = PROJECTS[i + 1];
    this.images = projectImages(project);
    this.loadBuild(project);
    this.viewerIndex = null;
    this.track?.nativeElement.scrollTo({ left: 0 });
    this.title.setTitle(`${project.title} | ${this.defaultTitle}`);
  }

  private async loadBuild(project: Project) {
    this.build = undefined;
    if (!project.builds) return;
    const build = await this.latestBuild.find(project.builds);
    // The visitor may have moved on to another project while GitHub was answering.
    if (this.project === project) this.build = build;
  }

  backToWork() {
    this.sections.go('work');
  }

  /** Scrolls the strip by most of its visible width, like a store listing's screenshot row. */
  scroll(direction: 1 | -1) {
    const el = this.track?.nativeElement;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: 'smooth' });
  }

  @HostListener('window:resize')
  updateArrows() {
    const el = this.track?.nativeElement;
    if (!el) {
      this.canScrollBack = this.canScrollForward = false;
      return;
    }
    // A few px of slack: the strip's padding can leave scrollLeft just above 0 after snapping.
    this.canScrollBack = el.scrollLeft > 8;
    this.canScrollForward = el.scrollLeft + el.clientWidth < el.scrollWidth - 8;
  }

  openViewer(index: number) {
    this.viewerIndex = index;
  }

  closeViewer() {
    this.viewerIndex = null;
  }

  step(direction: 1 | -1) {
    if (this.viewerIndex === null) return;
    const n = this.images.length;
    this.viewerIndex = (this.viewerIndex + direction + n) % n;
  }

  @HostListener('document:keydown', ['$event'])
  onKey(event: KeyboardEvent) {
    if (this.viewerIndex === null) return;
    if (event.key === 'Escape') this.closeViewer();
    else if (event.key === 'ArrowRight') this.step(1);
    else if (event.key === 'ArrowLeft') this.step(-1);
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
    this.title.setTitle(this.defaultTitle);
  }
}
