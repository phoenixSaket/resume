import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { MatIconModule } from '@angular/material/icon';
import { Title } from '@angular/platform-browser';
import { BehaviorSubject } from 'rxjs';
import { convertToParamMap } from '@angular/router';
import { ProjectDetailComponent } from './project-detail.component';
import { ProjectDownloadsComponent } from './project-downloads.component';
import { TechIconComponent } from '../shared/tech-icon.component';
import { findProject } from '../shared/projects';

describe('ProjectDetailComponent', () => {
  let component: ProjectDetailComponent;
  let fixture: ComponentFixture<ProjectDetailComponent>;
  let router: Router;
  let titleService: jasmine.SpyObj<Title>;
  let paramMap: BehaviorSubject<import('@angular/router').ParamMap>;

  beforeEach(async () => {
    paramMap = new BehaviorSubject(convertToParamMap({ slug: 'mac-companion' }));
    titleService = jasmine.createSpyObj<Title>('Title', ['getTitle', 'setTitle']);
    titleService.getTitle.and.returnValue('Original Title');

    await TestBed.configureTestingModule({
      declarations: [ProjectDetailComponent, ProjectDownloadsComponent, TechIconComponent],
      imports: [RouterTestingModule, MatIconModule],
      providers: [
        { provide: ActivatedRoute, useValue: { paramMap } },
        { provide: Title, useValue: titleService },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProjectDetailComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('should load the correct project with slug "mac-companion"', () => {
    const project = findProject('mac-companion');
    expect(component.project).toEqual(project);
    expect(component.previous).toBeUndefined();
    expect(component.next?.title).toBe('Receipter');
  });

  it('should update the page title and restore it on destroy', () => {
    expect(titleService.setTitle).toHaveBeenCalledWith('Mac Companion | Original Title');
    component.ngOnDestroy();
    expect(titleService.setTitle.calls.mostRecent().args).toEqual(['Original Title']);
  });

  it('should send an unknown slug back to the Work section', () => {
    const navigateSpy = spyOn(router, 'navigate');
    paramMap.next(convertToParamMap({ slug: 'unknown-slug' }));
    fixture.detectChanges();
    expect(navigateSpy).toHaveBeenCalledWith(['/'], { state: { section: 'work' }, replaceUrl: true });
  });

  it('should render the project title in the h1 element', () => {
    const project = findProject('mac-companion');
    fixture.detectChanges();
    const h1 = fixture.nativeElement.querySelector('h1');
    expect(h1.textContent).toContain(project!.title);
  });

  it('should not render the screenshot carousel for a project with no images', () => {
    paramMap.next(convertToParamMap({ slug: 'forgerock-android' }));
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.carousel')).toBeNull();
  });

  it('should show a Download section with platforms, file links and steps', () => {
    const platforms = Array.from<HTMLElement>(fixture.nativeElement.querySelectorAll('.platform'));
    expect(platforms.map(p => p.querySelector('h3')!.textContent)).toEqual(['macOS', 'Android']);
    const urls = findProject('mac-companion')!.downloads!.flatMap(d => d.files.map(f => f.url));
    const links = Array.from<HTMLAnchorElement>(fixture.nativeElement.querySelectorAll('.files a'));
    expect(links.map(a => a.href)).toEqual(urls);
    expect(platforms.every(p => p.querySelectorAll('li').length > 0)).toBeTrue();
  });

  it('should not show a Download section for a project with no builds', () => {
    paramMap.next(convertToParamMap({ slug: 'inkstead' }));
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.downloads')).toBeNull();
  });
});
