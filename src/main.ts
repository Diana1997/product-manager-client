import {bootstrapApplication, BrowserModule} from '@angular/platform-browser';
import { App } from './app/app';
import {importProvidersFrom} from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import {routes} from './app/app.routes';
import {provideRouter} from '@angular/router';

const appConfig = {
  providers: [
    provideRouter(routes),
    importProvidersFrom(BrowserModule, HttpClientModule)
  ]
};

bootstrapApplication(App, appConfig)
  .catch(err => console.error(err));
