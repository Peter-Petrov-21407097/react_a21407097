
"use client";

import { useState } from "react";
import useSWR from "swr";

// Interface de uma piada
interface Joke {
    id: number;
    type: string;
    setup: string;
    punchline: string;
}

// Endereço da API
const API_URL = "https://jokes.pw.deisi.ulusofona.pt/api/jokes/";

// Função para obter os dados
const fetcher = async (url: string): Promise<Joke[]> => {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Erro ao obter piadas");
    }

    return response.json();
};

export default function Jokes() {

    // Categoria selecionada
    const [categoria, setCategoria] = useState("all");

    // Obter piadas através do SWR
    const { data, error, isLoading, mutate } =
        useSWR<Joke[]>(API_URL, fetcher);

    // Lista de piadas
    const jokes = data ?? [];

    // Obter categorias disponíveis
    const categorias = Array.from(
        new Set(jokes.map(joke => joke.type))
    );

    // Filtrar piadas
    const piadasFiltradas = categoria === "all"
        ? jokes
        : jokes.filter(joke => joke.type === categoria);

    return (
        <div className="flex flex-col gap-5">

            {/* Apresentação */}
            <section>
                <h2 className="text-xl font-bold">
                    Jokes App
                </h2>

                <p className="mt-2">
                    Consulta várias piadas através da API
                    da Universidade Lusófona.
                </p>
            </section>

            {/* Seleção de categoria */}
            <section className="bg-white p-4 rounded-xl shadow-md">

                <label className="font-bold block mb-2">
                    Categoria:
                </label>

                <select
                    value={categoria}
                    onChange={(e) => setCategoria(e.target.value)}
                    className="border p-2 rounded-lg w-full"
                >
                    <option value="all">
                        Todas as piadas
                    </option>

                    {categorias.map(tipo => (
                        <option key={tipo} value={tipo}>
                            {tipo}
                        </option>
                    ))}
                </select>

                <button
                    onClick={() => mutate()}
                    disabled={isLoading}
                    className="mt-3 bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                >
                    Atualizar piadas
                </button>

            </section>

            {/* Carregamento */}
            {isLoading && (
                <p>A carregar piadas...</p>
            )}

            {/* Erro */}
            {error && (
                <p className="text-red-600">
                    Não foi possível carregar as piadas.
                </p>
            )}

            {/* Lista de piadas */}
            {!isLoading && !error && (
                <section className="flex flex-col gap-4">

                    <h3 className="font-bold text-lg">
                        Piadas disponíveis: {piadasFiltradas.length}
                    </h3>

                    {piadasFiltradas.map(joke => (

                        <div
                            key={joke.id}
                            className="bg-white p-4 rounded-xl shadow-md"
                        >

                            <div className="flex justify-between gap-3 mb-3">

                                <span className="font-bold">
                                    Piada #{joke.id}
                                </span>

                                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                                    {joke.type}
                                </span>

                            </div>

                            <p className="font-semibold">
                                {joke.setup}
                            </p>

                            <p className="mt-2 text-gray-700">
                                {joke.punchline}
                            </p>

                        </div>

                    ))}

                </section>
            )}

        </div>
    );
}
