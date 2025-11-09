import { Component, viewChild, ElementRef, afterRender, model } from '@angular/core';

@Component({
  selector: 'app-modal',
  imports: [],
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.css'
})
export class ModalComponent {
  modal = viewChild.required<ElementRef<HTMLDialogElement>>('modal');

  aberto = model(false);

  constructor() {
    // depois que rederizar, quando alterar a variavel aberto e for true, ele abre o modal
    afterRender(() => {
      if(this.aberto()) this.modal().nativeElement.showModal();
      else this.modal().nativeElement.close();
    })
  }

  fecharModal() {
    this.aberto.set(false);
  }
}
