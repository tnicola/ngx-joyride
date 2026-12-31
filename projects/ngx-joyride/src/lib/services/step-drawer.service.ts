import {
    Injectable,
    ComponentRef,
    EnvironmentInjector,
    ApplicationRef,
    Injector,
    EmbeddedViewRef,
    createComponent
} from '@angular/core';
import { JoyrideStepComponent } from '../components';
import { JoyrideStep } from '../models';

@Injectable()
export class StepDrawerService {
    private refMap: { [key: string]: ComponentRef<JoyrideStepComponent> } = {};

    constructor(
        private readonly environmentInjector: EnvironmentInjector,
        private appRef: ApplicationRef,
        private injector: Injector
    ) {}

    draw(step: JoyrideStep) {
        // 1. Create a component reference from the component
        const ref: ComponentRef<JoyrideStepComponent> = createComponent(
            JoyrideStepComponent,
            {
                environmentInjector: this.environmentInjector,
                elementInjector: this.injector
            }
        );

        // 2. Attach component to the appRef so that it's inside the ng component tree
        this.appRef.attachView(ref.hostView);

        // 3. Get DOM element from component
        const domElem = (ref.hostView as EmbeddedViewRef<any>)
            .rootNodes[0] as HTMLElement;

        // 4. Append DOM element to the body
        document.body.appendChild(domElem);

        const instance: JoyrideStepComponent = ref.instance;
        instance.step = step;
        ref.changeDetectorRef.detectChanges();
        step.stepInstance = instance;

        this.refMap[step.name] = ref;
    }

    remove(step: JoyrideStep) {
        const ref = this.refMap[step.name];
        if (!ref) {
            return;
        }
        this.appRef.detachView(ref.hostView);
        ref.destroy();
        delete this.refMap[step.name];
    }
}
