
"use client";

import { useState } from "react";
import useSWR from "swr";

interface Joke {
    id: number;
    type: string;
    setup: string;
    punchline: string;
}

const API_URL = "https://jokes.pw.deisi.ulusofona.pt/api/jokes/";

const fetcher = (url: string) =>
    fetch(url).then(response => response.json())

export default function Jokes() {

    // A. Gestão de estados
    const [id, setId] = useState<number | null>(null);

    // B. Fetch de dados
    const { data: jokes, error, isLoading } =
        useSWR<Joke[]>(API_URL, fetcher);

    

    const { data: joke } = useSWR<Joke>(
        id ? API_URL + id : null,
        fetcher
    );

    // C. Transformação de dados
    const lista = jokes??[];

    // D. Funções utilitárias
    function voltar() {
        setId(null);
    }

    // E. Handlers
    function selecionar(id: number) {
        setId(id);
    }

    // F. Efeitos
    // O useSWR gere os pedidos à API.

    

    // G. Renderização
    return (
        <div>

            <h2>Jokes App</h2>

            {id === null ? (

                <div>
                    {isLoading && <p>A carregar...</p>}

                    {error && <p>Erro ao carregar piadas.</p>}

                    {lista.map(joke => (
                        <div key={joke.id}>

                            <p>{joke.setup}</p>

                            <p>{joke.punchline}</p>

                            <button onClick={() => selecionar(joke.id)}>
                                Ver detalhes
                            </button>

                            <hr />

                        </div>
                    ))}
                </div>

            ) : (

                <div>
                    <button onClick={voltar}>
                        Voltar
                    </button>

                    {joke && (
                        <div>
                            <p>ID: {joke.id}</p>
                            <p>Tipo: {joke.type}</p>
                            <p>Setup: {joke.setup}</p>
                            <p>Punchline: {joke.punchline}</p>
                        </div>
                    )}
                </div>

            )}

        </div>
    );
}
