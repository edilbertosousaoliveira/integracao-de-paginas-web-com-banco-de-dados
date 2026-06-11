import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Editora } from '../editora';
import { Livro } from '../livro';
import { ControleEditoraService } from '../controle-editora.service';
import { ControleLivrosService } from '../controle-livros.service';

@Component({
  selector: 'app-livro-lista',
  standalone: false,
  templateUrl: './livro-lista.component.html',
  styleUrl: './livro-lista.component.css',
})
export class LivroListaComponent implements OnInit {

  private servEditora: ControleEditoraService;
  private servLivros: ControleLivrosService;
  private cdRef: ChangeDetectorRef

  editoras: Array<Editora> = [];
  livros: Array<Livro> = [];

  constructor(servEditora: ControleEditoraService,
    servLivros: ControleLivrosService, cdRef: ChangeDetectorRef) {
    this.servEditora = servEditora;
    this.servLivros = servLivros;
    this.cdRef = cdRef;
  }

  ngOnInit(): void {
    this.editoras = this.servEditora.getEditoras();
    this.servLivros.obterLivros()
      .then(dados => {
        this.livros = dados;
        this.cdRef.detectChanges();
      });
  }

  excluir = (codigo: string): void => {
    this.servLivros.excluir(codigo)
      .then(() => {
        this.servLivros.obterLivros()
          .then(dados => {
            this.livros = dados;
            this.cdRef.detectChanges();
          });
      });
  }

  obterNome = (codEditora: number): string => this.servEditora.getNomeEditora(codEditora);
}
