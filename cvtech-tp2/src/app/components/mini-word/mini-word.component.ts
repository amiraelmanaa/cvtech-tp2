import { NgStyle } from '@angular/common';
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

/** (TP1 exo 4, corrigé) Mini Word : 3 signaux pilotent le style du paragraphe. */
@Component({
  selector: 'app-mini-word',
  imports: [FormsModule, NgStyle],
  templateUrl: './mini-word.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MiniWordComponent {
  protected readonly color = signal('#2e7d32');
  protected readonly size = signal(30);
  protected readonly font = signal('Arial');
  protected readonly fonts = ['Arial', 'Verdana', 'Times New Roman', 'Courier New', 'Georgia', 'Comic Sans MS'];
}
