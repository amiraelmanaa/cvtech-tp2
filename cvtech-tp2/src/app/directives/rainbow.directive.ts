import { Directive, signal } from '@angular/core';

/**
 * (TP1 exo 6, corrigé) À chaque lettre tapée, la couleur du texte ET de la
 * bordure de l'<input> changent aléatoirement.
 *
 * Sélecteur "input[appRainbow]" : uniquement sur un <input> qui a l'attribut.
 * CORRECTION : on utilise la propriété "host" (au lieu de @HostBinding /
 * @HostListener) et un SIGNAL pour la couleur.
 */
@Directive({
  selector: 'input[appRainbow]',
  host: {
    '[style.color]': 'color()',
    '[style.borderColor]': 'color()',
    '(keyup)': 'onKeyUp()',
  },
})
export class RainbowDirective {
  protected readonly color = signal('black');

  protected onKeyUp(): void {
    const channel = () => Math.floor(Math.random() * 256);
    this.color.set(`rgb(${channel()}, ${channel()}, ${channel()})`);
  }
}
