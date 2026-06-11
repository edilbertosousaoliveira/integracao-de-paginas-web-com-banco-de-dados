import { Component, OnInit } from '@angular/core';
import { Livro } from '../livro';
import { Editora } from '../editora';
import { ControleEditoraService } from '../controle-editora.service';
import { ControleLivrosService } from '../controle-livros.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-livro-dados',
  standalone: false,
  templateUrl: './livro-dados.component.html',
  styleUrl: './livro-dados.component.css',
})
export class LivroDadosComponent implements OnInit {

  private servEditora: ControleEditoraService;
  private servLivros: ControleLivrosService;
  private router: Router;

  livro: Livro;
  autoresForm: string = "";
  editoras: Array<Editora> = [];

  constructor(servEditora: ControleEditoraService,
    servLivros: ControleLivrosService, router: Router) {

    this.livro = new Livro();
    this.servEditora = servEditora;
    this.servLivros = servLivros;
    this.router = router;
  }

  ngOnInit() {
    this.editoras = this.servEditora.getEditoras();
  }

  incluir = (): void => {
    const autores = this.autoresForm.split('\n');
    for (const autor of autores) {
      this.livro.autores.push(autor);
    }

    this.servLivros.incluir(this.livro).then(() => this.router.navigateByUrl("/lista"));
  }

  cancelar = (): void => {
    this.livro = new Livro();
    this.autoresForm = "";
  }
}
