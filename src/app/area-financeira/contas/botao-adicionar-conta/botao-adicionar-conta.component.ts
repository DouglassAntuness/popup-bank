import { Component, input, output, signal } from '@angular/core';
import { BotaoComponent } from '../../../compartilhados/botao/botao.component';
import { FormsModule } from '@angular/forms';
import { ModalComponent } from '../../../compartilhados/modal/modal.component';
import { Conta } from '../../compartilhados/conta.model';

@Component({
  selector: 'app-botao-adicionar-conta',
  imports: [BotaoComponent, FormsModule, ModalComponent],
  templateUrl: './botao-adicionar-conta.component.html',
  styleUrl: './botao-adicionar-conta.component.css'
})
export class BotaoAdicionarContaComponent {
  modalAberto = signal(false);
  novaConta = {
    conta: "",
    saldo: ""
  }

  contaCriada = output<Conta>();

  abrirModal() {
    this.modalAberto.set(true);
  }

  aoSubmeter() {
    const novaConta = new Conta(
      this.novaConta.conta,
      Number(this.novaConta.saldo)
    );

    this.contaCriada.emit(novaConta);
    this.modalAberto.set(false);
  }
}
