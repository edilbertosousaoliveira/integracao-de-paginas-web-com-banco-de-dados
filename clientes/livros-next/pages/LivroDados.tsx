import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ControleLivros } from "@/controle/ControleLivros";
import { controleEditoraService } from "@/servico/ControleEditoraService";
import { Livro } from "@/model/livro";

const controleLivros = new ControleLivros();

export default function LivroDados() {
    const [titulo, setTitulo] = useState("");
    const [resumo, setResumo] = useState("");
    const [autores, setAutores] = useState("");
    const [codEditora, setCodEditora] = useState(0);

    const editoras = controleEditoraService.getEditoras();
    const router = useRouter();

    const incluir = (event: React.FormEvent) => {
        event.preventDefault();

        const novoLivro = new Livro();
        novoLivro.codigo = "";
        novoLivro.titulo = titulo;
        novoLivro.resumo = resumo;
        novoLivro.codEditora = codEditora;
        novoLivro.autores = autores.split("\n").filter(autor => autor.trim() !== "");

        controleLivros.incluir(novoLivro).then(() => {
            router.push("/");
        });
    };

    return (
        <main className="container-sm">
            <h1>Dados do Livro</h1>
            <form className="col-sm-6" onSubmit={incluir}>
                <div className="mb-3">
                    <label htmlFor="titulo" className="form-label">Título</label>
                    <input
                        type="text"
                        className="form-control"
                        id="titulo"
                        value={titulo}
                        onChange={(e) => setTitulo(e.target.value)}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label htmlFor="resumo" className="form-label">Resumo</label>
                    <textarea
                        className="form-control"
                        id="resumo"
                        rows={3}
                        value={resumo}
                        onChange={(e) => setResumo(e.target.value)}
                    ></textarea>
                </div>

                <div className="mb-3">
                    <label htmlFor="codEditora" className="form-label">Editora</label>
                    <select
                        className="form-select"
                        id="codEditora"
                        value={codEditora}
                        onChange={(e) => setCodEditora(Number(e.target.value))}
                        required
                    >
                        <option value={0} disabled>Selecione uma editora</option>
                        {editoras.map((editora) => (
                            <option key={editora.codEditora} value={editora.codEditora}>
                                {editora.nome}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="mb-3">
                    <label htmlFor="autores" className="form-label">Autores (1 por linha)</label>
                    <textarea
                        className="form-control"
                        id="autores"
                        rows={3}
                        value={autores}
                        onChange={(e) => setAutores(e.target.value)}
                    ></textarea>
                </div>

                <button type="submit" className="btn btn-primary">
                    Salvar Dados
                </button>
            </form>
        </main>
    );
}