import { Component } from '@angular/core';
import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { JoyrideDirective } from './directives/joyride.directive';
import { JoyrideModule } from './joyride.module';
import { provideJoyride } from './joyride.providers';
import { JoyrideService } from './services/joyride.service';

@Component({
    standalone: true,
    imports: [JoyrideDirective],
    template: `<div joyrideStep="standaloneStep" joyrideTitle="Standalone Title" joyrideText="Works without NgModule">Target</div>`
})
class StandaloneHostComponent {
    constructor(public readonly joyrideService: JoyrideService) {}
}

describe('Standalone provideJoyride() and JoyrideModule backwards compatibility', () => {
    afterEach(() => {
        document.querySelectorAll('.joyride-step__holder, .backdrop-container').forEach(el => el.remove());
    });

    it('should register steps, start, and close a tour using provideJoyride() without JoyrideModule or Router', fakeAsync(() => {
        TestBed.configureTestingModule({
            imports: [StandaloneHostComponent],
            providers: [provideJoyride()]
        });

        const fixture = TestBed.createComponent(StandaloneHostComponent);
        fixture.detectChanges();

        const service = fixture.componentInstance.joyrideService;
        expect(service).toBeTruthy();

        service.startTour({ steps: ['standaloneStep'], waitingTime: 1 });
        tick(50);

        const stepEl = document.body.querySelector('#joyride-step-standaloneStep');
        expect(stepEl).not.toBeNull();
        expect(stepEl?.textContent).toContain('Standalone Title');

        service.closeTour();
        expect(document.body.querySelector('#joyride-step-standaloneStep')).toBeNull();
    }));

    it('should still provide JoyrideService and work via JoyrideModule.forRoot()', fakeAsync(() => {
        TestBed.configureTestingModule({
            imports: [JoyrideModule.forRoot(), StandaloneHostComponent]
        });

        const fixture = TestBed.createComponent(StandaloneHostComponent);
        fixture.detectChanges();

        const service = TestBed.inject(JoyrideService);
        expect(service).toBeTruthy();

        service.startTour({ steps: ['standaloneStep'], waitingTime: 1 });
        tick(50);

        expect(document.body.querySelector('#joyride-step-standaloneStep')).not.toBeNull();
        service.closeTour();
    }));
});
