import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { JoyrideModule } from 'ngx-joyride';

import { ShowcaseRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { OverviewComponent } from './pages/overview.component';
import { AnalyticsComponent } from './pages/analytics.component';
import { SettingsComponent } from './pages/settings.component';

@NgModule({
  imports: [
    BrowserModule,
    CommonModule,
    FormsModule,
    ShowcaseRoutingModule,
    JoyrideModule.forRoot()
  ],
  declarations: [
    AppComponent,
    OverviewComponent,
    AnalyticsComponent,
    SettingsComponent
  ],
  bootstrap: [AppComponent]
})
export class ShowcaseModule {}
