import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainPageComponent } from './main-page/main-page.component';
import { ProjectDetailComponent } from './project-detail/project-detail.component';

const routes: Routes = [
  { path: '', component: MainPageComponent },
  { path: 'projects/:slug', component: ProjectDetailComponent },
  { path: '**', redirectTo: '' },
];

@NgModule({
  // Section scrolling is done by SectionScrollService so it can match the menu's timing.
  imports: [RouterModule.forRoot(routes, {
    scrollPositionRestoration: 'enabled',
  })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
