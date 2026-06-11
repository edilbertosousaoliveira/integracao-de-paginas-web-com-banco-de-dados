interface Editora {
  codEditora: number;
  nome: string;
}

class ControleEditoraService {

  editoras: Editora[] = [
    { codEditora: 1, nome: "Alta Books (Edição brasileira)" },
    { codEditora: 2, nome: "Elsevier (Edição brasileira)" },
    { codEditora: 3, nome: "Addison-Wesley Professional" }
  ];

  getNomeEditora(codEditora: number){
    const editora = this.editoras.filter(editora => editora.codEditora == codEditora).pop();
    if (editora!=null)
      return editora.nome;
    else
      return "";
  }

  getEditoras = (): Editora[] => this.editoras;
}

export const controleEditoraService = new ControleEditoraService();