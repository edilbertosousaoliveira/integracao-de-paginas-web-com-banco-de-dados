import { Injectable } from '@angular/core';
import { Livro } from './livro';

const baseURL = "http://localhost:3030/livros";

interface LivroMongo {
  _id: string | null;
  codEditora: number;
  titulo: string;
  resumo: string;
  autores: string[];
}

@Injectable({
  providedIn: 'root',
})
export class ControleLivrosService {

  private livroToLivroMongo(livro: Livro): LivroMongo {
    const { codigo, codEditora, titulo, resumo, autores } = livro;
    return {
      _id: codigo || null,
      codEditora: codEditora,
      titulo: titulo,
      resumo: resumo,
      autores: autores
    };
  }

  private livroMongoToLivro(livroMongo: LivroMongo): Livro {
    const { _id, codEditora, titulo, resumo, autores } = livroMongo;

    const livro = new Livro();
    livro.codigo = _id || "";
    livro.codEditora = codEditora;
    livro.titulo = titulo;
    livro.resumo = resumo;
    livro.autores = autores;

    return livro;
  }

  async obterLivros(): Promise<Livro[]> {
    try {
      const response = await fetch(baseURL, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Erro ao recuperar os livros: ${response.status} - ${response.statusText}`);
      }

      const livrosMongo = await response.json() as LivroMongo[];
      return livrosMongo.map(livroMongo => this.livroMongoToLivro(livroMongo));
    } catch (error) {
      console.error("Erro ao recuperar os livros:", error);
      throw error;
    }
  }

  async excluir(codigo: string): Promise<boolean> {
    try {
      const response = await fetch(`${baseURL}/${codigo}`, {
        method: 'DELETE',
      });

      return response.ok;
    } catch (error) {
      console.error(`Erro ao excluir o livro${codigo}:`, error);
      return false;
    }
  }

  async incluir(livro: Livro): Promise<boolean> {
    try {
      const response = await fetch(baseURL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(this.livroToLivroMongo(livro)),
      });

      return response.ok;
    } catch (error) {
      console.error("Erro ao cadastrar o livro:", error);
      return false;
    }
  }

}
