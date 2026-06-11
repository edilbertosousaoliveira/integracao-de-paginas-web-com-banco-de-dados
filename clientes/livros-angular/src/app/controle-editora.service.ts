import { Injectable } from '@angular/core';
import { Editora } from './editora';

@Injectable({
  providedIn: 'root',
})
export class ControleEditoraService {
  private editoras: Array<Editora>;

  constructor(){
    this.editoras = [
      {codEditora: 1, nome: "Alta Books (Edição brasileira)"},
      {codEditora: 2, nome: "Elsevier (Edição brasileira)"},
      {codEditora: 3, nome: "Addison-Wesley Professional"}
    ];
  }

  getNomeEditora(codEditora: number): string{
    const editora = this.editoras.filter(editora => editora.codEditora == codEditora).pop();
    if (editora!=null)
      return editora.nome;
    else
      return "";
  }
  
  getEditoras = (): Array<Editora> => this.editoras;
}
