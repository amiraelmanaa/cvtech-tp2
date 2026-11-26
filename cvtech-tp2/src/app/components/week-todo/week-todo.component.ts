import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TodoComponent } from '../todo/todo.component';

/** (TP1 exo 8) 5 colonnes, une par jour : chacune est un <app-todo> indépendant. */
@Component({
  selector: 'app-week-todo',
  imports: [TodoComponent],
  templateUrl: './week-todo.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WeekTodoComponent {
  protected readonly days = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'];
}
