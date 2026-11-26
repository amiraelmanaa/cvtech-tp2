import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoService } from '../../services/todo.service';

/**
 * (TP1 exo 7, corrigé) Composant Todo.
 * providers: [TodoService] => une instance du service PAR composant
 * (dans WeekTodo chaque jour a sa propre liste).
 */
@Component({
  selector: 'app-todo',
  imports: [FormsModule],
  providers: [TodoService],
  templateUrl: './todo.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoComponent {
  readonly title = input('Todo'); // input signal avec valeur par défaut

  protected readonly todoService = inject(TodoService);
  protected readonly todos = this.todoService.todos;

  protected readonly name = signal('');
  protected readonly content = signal('');

  protected addTodo(): void {
    if (!this.name().trim()) return; // nom vide ignoré
    this.todoService.addTodo(this.name(), this.content());
    this.name.set('');
    this.content.set('');
  }
}
