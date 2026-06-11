import { Injectable } from '@angular/core';
import { Livro } from './livro';

@Injectable({
  providedIn: 'root',
})
export class ControleLivrosService {
  private livros: Array<Livro>;

  constructor(){
    this.livros = [
      {codigo: 1,
       codEditora: 1,
       titulo: "Código Limpo: Habilidades Práticas do Agile Software",
       resumo: "O livro ensina os princípios e práticas de escrita de código limpo, legível e manutenível.",
       autores: ["Robert C. Martin"]
      },
      {codigo: 2,
       codEditora: 2,
       titulo: "O Programador Pragmático: De Aprendiz a Mestre",
       resumo: "Uma coletânea de conselhos práticos para a carreira de desenvolvimento, abrangendo desde a depuração técnica até a gestão de carreira e postura profissional.",
       autores: ["Andrew Hunt", "David Thomas"]
      },
      {codigo: 3,
       codEditora: 3,
       titulo: "Padrões de Projetos: Soluções Reutilizáveis de Software Orientados a Objetos",
       resumo: "Este clássico catalogou soluções reutilizáveis para problemas recorrentes no design de software orientado a objetos.",
       autores: ["Erich Gamma", "Richard Helm", "Ralph Johnson", "John Vlissides"]
      }
    ];
  }

  obterLivros = (): Array<Livro> => this.livros;
  
  incluir(livro: Livro): void{
    livro.codigo = this.livros.length > 0 ? Math.max(...this.livros.map(livro => livro.codigo)) + 1 : 1;
    this.livros.push(livro);
  }

  excluir(codigo: number): void{
    const indexLivro = this.livros.findIndex(livro => livro.codigo == codigo);
    if (indexLivro != -1)
      this.livros.splice(indexLivro, 1);
  }
}
