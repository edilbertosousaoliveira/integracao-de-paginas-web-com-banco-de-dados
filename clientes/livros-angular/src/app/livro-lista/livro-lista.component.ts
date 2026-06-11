import { Component, OnInit } from '@angular/core';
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

  editoras: Array<Editora> = [];
  livros: Array<Livro> = [];

  constructor(servEditora: ControleEditoraService,
    servLivros: ControleLivrosService) {

    this.servEditora = servEditora;
    this.servLivros = servLivros;
  }

  ngOnInit(): void { 
    this.editoras = this.servEditora.getEditoras();
    this.livros = this.servLivros.obterLivros();
  }

  excluir = (codigo: number): void => {
    this.servLivros.excluir(codigo);
    this.livros = this.servLivros.obterLivros();
  }

  obterNome = (codEditora: number): string => this.servEditora.getNomeEditora(codEditora);
}
