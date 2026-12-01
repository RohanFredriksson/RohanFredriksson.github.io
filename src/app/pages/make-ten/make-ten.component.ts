import { Component } from '@angular/core';

import { FooterComponent } from '../../components/footer/footer.component';
import { HeaderComponent } from '../../components/header/header.component';
import { HoverGifComponent } from '../../components/hover-gif/hover-gif.component';
import { MAKE_TEN_APP_STORE_URL, MakeTenNavComponent } from '../../components/make-ten-nav/make-ten-nav.component';
import { compute } from '../../modules/compute';

@Component({
  selector: 'app-make-ten-page',
  imports: [HeaderComponent, FooterComponent, HoverGifComponent, MakeTenNavComponent],
  templateUrl: './make-ten.component.html',
  styleUrl: './make-ten.component.scss'
})
export class MakeTenComponent {
  readonly appStoreUrl = MAKE_TEN_APP_STORE_URL;

  /** The digits entered so far, at most four. */
  code = '';
  /** The solution for a complete code, written with ×, ÷ and −, or null when there is none. */
  answer: string | null = null;

  onInput(input: HTMLInputElement): void {
    // Filter before trimming to four, so a pasted "5 6 7 8" keeps all its digits.
    const digits = input.value.replace(/\D/g, '').slice(0, 4);
    // Write back every time: if the digits didn't change, Angular wouldn't redraw a stray letter away.
    input.value = digits;
    this.code = digits;
    this.answer = digits.length === 4 ? this.format(compute(digits)) : null;
  }

  private format(solution: string | null): string | null {
    return solution?.replace(/\*/g, '×').replace(/\//g, '÷').replace(/ - /g, ' − ') ?? null;
  }
}
