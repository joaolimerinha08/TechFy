import { Component, inject } from '@angular/core';
import { BotaoConfirmar } from "../../shared/botao-confirmar/botao-confirmar";
import { BotaoCancelar } from "../../shared/botao-cancelar/botao-cancelar";
import { Cartao } from "../../shared/cartao/cartao";
import {MatIconModule} from '@angular/material/icon';
import { Router } from "@angular/router";


@Component({
  selector: 'app-dashboard',
  imports: [BotaoConfirmar, Cartao, MatIconModule, BotaoCancelar],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  private router = inject(Router);

  irParaRelatorio(): void {
    this.router.navigate(['/relatorio']);
  }

  irParaSaidaAlunos(): void {
    this.router.navigate(['/saida-alunos']);
  }
}