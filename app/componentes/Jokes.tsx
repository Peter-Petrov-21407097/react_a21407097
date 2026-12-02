
"use client";

import { url } from "inspector";
import { useState } from "react";
import useSWR from "swr";

interface Joke {
    id: number;
    type: string;
    setup: string;
    punchline: string;
}
/* Rotas */
/* app/api/amigos/[id]/route.ts          */

export async function GET(request: Request,
      { params }: { params: Promise<{ id: string }>}){
const { id } = await params;

const url=`https://jokes.pw.deisi.ulusofona.pt/api/docs"/${id}`
const res = await fetch(url)
const data = await res.json()
return Response.json(data, { status: 200 })
}


const fetcher = (url: string) =>
    fetch(url).then(response => response.json())

export default function Jokes() {

    // A. Gestão de estados
    const [id, setId] = useState<number | null>(null);

    // B. Fetch de dados
    const { data: jokes, error, isLoading } =
        useSWR<Joke[]>(url, fetcher);

    
    const { data: joke } = useSWR<Joke>(
        id ? url  : null,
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
