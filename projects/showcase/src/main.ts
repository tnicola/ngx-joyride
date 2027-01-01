import { enableProdMode } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, withHashLocation } from '@angular/router';
import { provideJoyride } from 'ngx-joyride';

import { AppComponent } from './app/app.component';
import { SHOWCASE_ROUTES } from './app/app.routes';
import { environment } from './environments/environment';

if (environment.production) {
  enableProdMode();
}

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(SHOWCASE_ROUTES, withHashLocation()),
    provideJoyride()
  ]
}).catch((err) => console.error(err));
