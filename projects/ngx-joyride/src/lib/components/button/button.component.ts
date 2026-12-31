import { Component, Input, EventEmitter, Output } from "@angular/core";
import { NgStyle } from "@angular/common";

@Component({
    selector: 'joyride-button',
    standalone: true,
    imports: [NgStyle],
    templateUrl: './button.component.html',
    styleUrls: ['./button.component.scss']
})
export class JoyrideButtonComponent {
    hover: boolean;
    
    @Input() 
    color: string;
    
    @Output()
    clicked: EventEmitter<any> = new EventEmitter();

    onClick() {
        this.clicked.emit();
    }
}