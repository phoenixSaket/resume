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
import { LatestBuild, LatestBuildService } from '../shared/latest-build.service';
import { findProject } from '../shared/projects';

describe('ProjectDetailComponent', () => {
  let component: ProjectDetailComponent;
  let fixture: ComponentFixture<ProjectDetailComponent>;
  let router: Router;
  let titleService: jasmine.SpyObj<Title>;
  let build: LatestBuild;
  let paramMap: BehaviorSubject<import('@angular/router').ParamMap>;

  beforeEach(async () => {
    build = { status: 'unknown', files: [] };
    paramMap = new BehaviorSubject(convertToParamMap({ slug: 'mac-companion' }));
    titleService = jasmine.createSpyObj<Title>('Title', ['getTitle', 'setTitle']);
    titleService.getTitle.and.returnValue('Original Title');

    await TestBed.configureTestingModule({
      declarations: [ProjectDetailComponent, ProjectDownloadsComponent, TechIconComponent],
      imports: [RouterTestingModule, MatIconModule],
      providers: [
        { provide: ActivatedRoute, useValue: { paramMap } },
        { provide: Title, useValue: titleService },
        { provide: LatestBuildService, useValue: { find: async () => build } },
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

  const open = async (slug: string, latest: LatestBuild) => {
    build = latest;
    paramMap.next(convertToParamMap({ slug }));
    await fixture.whenStable();
    fixture.detectChanges();
  };
  const fileLinks = () => Array.from<HTMLAnchorElement>(fixture.nativeElement.querySelectorAll('.files a')).map(a => a.href);

  it('should link each platform to its file in the latest release', async () => {
    const file = (name: string) => ({ name, size: 1048576, url: `https://example.test/${name}` });
    await open('mac-companion', { status: 'published', version: '9.9.9', files: ['A-9.9.9-macOS.zip', 'A-9.9.9-macOS.dmg',
      'A-9.9.9-android.apk', 'A-9.9.9-macOS.pkg'].map(file) });
    expect(fileLinks().map(u => u.split('.').pop())).toEqual(['pkg', 'dmg', 'zip', 'apk']);
    expect(fixture.nativeElement.querySelector('.platform').textContent).toContain('Version 9.9.9');
  });

  it('should link to the latest release page when GitHub cannot be asked', async () => {
    await open('mac-companion', { status: 'unknown', files: [] });
    expect(new Set(fileLinks())).toEqual(new Set(['https://github.com/phoenixSaket/macCompanion-releases/releases/latest']));
  });

  it('should offer no file until the first build is published', async () => {
    await open('inkstead', { status: 'none', files: [] });
    expect(fileLinks()).toEqual([]);
    expect(fixture.nativeElement.querySelector('.downloads').textContent).toContain('not out yet');
  });
});
