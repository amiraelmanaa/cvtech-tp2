import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RainbowDirective } from '../../directives/rainbow.directive';

@Component({
  selector: 'app-rainbow',
  imports: [RainbowDirective],
  templateUrl: './rainbow.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RainbowComponent {}
