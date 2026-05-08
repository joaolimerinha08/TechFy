import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { BotaoConfirmar } from '../../shared/botao-confirmar/botao-confirmar';
import { BotaoCancelar } from '../../shared/botao-cancelar/botao-cancelar';
import { Turno } from '../../core/types/Turma';
import { TurmaForm } from '../../core/types/TurmaForm';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TurmaService } from '../../core/services/turma.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-cadastrar-turma',
  standalone: true,
  imports: [
    CommonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatSelectModule,
    BotaoConfirmar,
    BotaoCancelar,
    ReactiveFormsModule
  ],
  templateUrl: './cadastrar-turma.html',
  styleUrls: ['./cadastrar-turma.css'],
})
export class CadastrarTurma {
  private service = inject(TurmaService);
  private toastr = inject(ToastrService);

  readonly Turno = Turno;

  formulario = new FormGroup({
    anoLetivo: new FormControl<number>(0, {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.min(2015),
        Validators.max(2100)
      ]
    }),
    nome: new FormControl<string>('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(50)
      ]
    }),
    turno: new FormControl<Turno>(Turno.manha, {
      nonNullable: true,
      validators: [
        Validators.required
      ]
    })
  });

   cadastrar(): void {
    if (!this.formulario.valid) {
      this.formulario.markAllAsTouched();
      this.toastr.error('Por favor, corrija os dados do formulário', 'ERRO');
      return;
    }

    const dadosParaEnviar = this.formulario.value as TurmaForm;
    this.service.criar(dadosParaEnviar).subscribe({
      next: () => {
        this.toastr.success('Turma cadastrada com sucesso!', 'SUCESSO');
        this.formulario.reset({ anoLetivo: 0, nome: '', turno: Turno.manha });
      },
      error: () => {
        this.toastr.error('Erro ao cadastrar turma', 'ERRO');
      }
    });
  }

      cancelar(): void {
        this.formulario.reset({ anoLetivo: 0, nome: '', turno: Turno.manha });
      }
}
  
