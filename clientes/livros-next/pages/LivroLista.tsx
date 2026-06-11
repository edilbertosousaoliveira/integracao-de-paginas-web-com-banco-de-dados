import React, { useState, useEffect } from "react";
import { ControleLivros } from "@/controle/ControleLivros";
import { controleEditoraService } from "@/servico/ControleEditoraService";
import { Livro } from "@/model/livro";

const controleLivros = new ControleLivros();

export default function LivroLista() {
    const [livros, setLivros] = useState<Livro[]>([]);
    const [carregado, setCarregado] = useState<boolean>(false);

    useEffect(() => {
        if (!carregado) {
            controleLivros.obterLivros()
                .then(dados => {
                    setLivros(dados);
                    setCarregado(true);
                })
        }
    }, [carregado]);

    const excluir = (codigo: string) => {
        controleLivros.excluir(codigo)
            .then(() => {
                setCarregado(false);
            });
    };

    const obterNome = (codEditora: number) => controleEditoraService.getNomeEditora(codEditora);

    return (
        <main className="container-fluid">
            <h1>Catálogo de Livros</h1>
            <table className="table table-striped">
                <thead className="table-dark">
                    <tr>
                        <th>Título</th>
                        <th>Resumo</th>
                        <th>Editora</th>
                        <th>Autores</th>
                    </tr>
                </thead>
                <tbody>
                    {livros.map((livro, index) => (
                        <tr key={index}>
                            <td>
                                {livro.titulo}<br />
                                <button onClick={() => excluir(livro.codigo)} className="btn btn-danger">Excluir</button>
                            </td>
                            <td>{livro.resumo}</td>
                            <td>{ obterNome(livro.codEditora) }</td>
                            <td>
                                <ul>
                                    {livro.autores.map((autor, idx) => (
                                        <li key={idx}>{autor}</li>
                                    ))}
                                </ul>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </main >
    )

} 