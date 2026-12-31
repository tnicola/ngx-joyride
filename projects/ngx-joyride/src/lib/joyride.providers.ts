import { EnvironmentProviders, Provider, makeEnvironmentProviders } from '@angular/core';
import { JoyrideService } from './services/joyride.service';
import { JoyrideStepService } from './services/joyride-step.service';
import { JoyrideStepsContainerService } from './services/joyride-steps-container.service';
import { JoyrideBackdropService } from './services/joyride-backdrop.service';
import { EventListenerService } from './services/event-listener.service';
import { DocumentService } from './services/document.service';
import { JoyrideOptionsService } from './services/joyride-options.service';
import { StepDrawerService } from './services/step-drawer.service';
import { DomRefService } from './services/dom.service';
import { LoggerService } from './services/logger.service';
import { TemplatesService } from './services/templates.service';

export const JOYRIDE_PROVIDERS: Provider[] = [
    JoyrideService,
    JoyrideStepService,
    JoyrideStepsContainerService,
    JoyrideBackdropService,
    EventListenerService,
    DocumentService,
    JoyrideOptionsService,
    StepDrawerService,
    DomRefService,
    LoggerService,
    TemplatesService,
];

export function provideJoyride(): EnvironmentProviders {
    return makeEnvironmentProviders(JOYRIDE_PROVIDERS);
}
