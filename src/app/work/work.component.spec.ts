import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatIconModule } from '@angular/material/icon';
import { RouterTestingModule } from '@angular/router/testing';

import { PROJECTS } from '../shared/projects';
import { TechIconComponent } from '../shared/tech-icon.component';
import { WorkComponent } from './work.component';

describe('WorkComponent', () => {
  let component: WorkComponent;
  let fixture: ComponentFixture<WorkComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [WorkComponent, TechIconComponent],
      imports: [RouterTestingModule, MatIconModule]
    });
    fixture = TestBed.createComponent(WorkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should link a card to the detail page of every project', () => {
    const links = Array.from<HTMLAnchorElement>(fixture.nativeElement.querySelectorAll('.title-link'));
    expect(links.map(a => a.getAttribute('href'))).toEqual(PROJECTS.map(p => `/projects/${p.slug}`));
  });

  it('should size the tiles to fill whole rows of the 4-column and 2-column grids', () => {
    const cells = (large: number) => component.projects
      .reduce((sum, p) => sum + (p.size === 'large' ? large : p.size === 'wide' ? 2 : 1), 0);
    expect(cells(4) % 4).toBe(0);
    expect(cells(2) % 2).toBe(0);
  });
});
