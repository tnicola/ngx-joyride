import { NgModule, ModuleWithProviders } from '@angular/core';
import { CommonModule } from '@angular/common';
import { JoyrideDirective } from './directives/joyride.directive';
import { JoyrideStepComponent } from './components/step/joyride-step.component';
import { JoyrideButtonComponent } from './components/button/button.component';
import { JoyrideCloseButtonComponent } from './components/close-button/close-button.component';
import { JoyrideArrowComponent } from './components/arrow/arrow.component';
import { JOYRIDE_PROVIDERS } from './joyride.providers';

@NgModule({
    imports: [
        CommonModule,
        JoyrideDirective,
        JoyrideStepComponent,
        JoyrideArrowComponent,
        JoyrideButtonComponent,
        JoyrideCloseButtonComponent,
    ],
    exports: [JoyrideDirective],
})
export class JoyrideModule {
    static forRoot(): ModuleWithProviders<JoyrideModule> {
        return {
            ngModule: JoyrideModule,
            providers: [...JOYRIDE_PROVIDERS],
        };
    }
    static forChild(): ModuleWithProviders<JoyrideModule> {
        return {
            ngModule: JoyrideModule,
            providers: [],
        };
    }
}
