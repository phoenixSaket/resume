import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavigationComponent } from './navigation/navigation.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatIconModule } from '@angular/material/icon';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { ExperienceComponent } from './experience/experience.component';
import { WorkComponent } from './work/work.component';
import { EducationComponent } from './education/education.component';
import { ContactComponent } from './contact/contact.component';
import { TechIconComponent } from './shared/tech-icon.component';
import { MainPageComponent } from './main-page/main-page.component';
import { ProjectDetailComponent } from './project-detail/project-detail.component';
import { ProjectDownloadsComponent } from './project-detail/project-downloads.component';

@NgModule({
  declarations: [
    AppComponent,
    NavigationComponent,
    HomeComponent,
    AboutComponent,
    ExperienceComponent,
    WorkComponent,
    EducationComponent,
    ContactComponent,
    TechIconComponent,
    MainPageComponent,
    ProjectDetailComponent,
    ProjectDownloadsComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatIconModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
