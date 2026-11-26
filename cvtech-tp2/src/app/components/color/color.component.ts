import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

const DEFAULT_COLOR = 'lightgray';

/** (TP1 exo 1, corrigé) La couleur saisie colore le div. État = signal. */
@Component({
  selector: 'app-color',
  imports: [FormsModule],
  templateUrl: './color.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ColorComponent {
  // [(ngModel)] accepte directement un signal en two-way binding.
  protected readonly color = signal(DEFAULT_COLOR);
  protected readonly inputValue = signal('');

  protected onInput(value: string): void {
    this.inputValue.set(value);
    this.color.set(value || DEFAULT_COLOR);
  }

  protected reset(): void {
    this.inputValue.set('');
    this.color.set(DEFAULT_COLOR);
  }
}
