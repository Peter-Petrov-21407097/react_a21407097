
"use client";

import useSWR from "swr";
import Link from "next/link";

interface Joke {
    id: number;
    type: string;
    setup: string;
    punchline: string;
}

const API_URL = "https://jokes.pw.deisi.ulusofona.pt/api/jokes/";

const fetcher = (url: string) =>
    fetch(url).then(response => response.json());

export default function Jokes() {

    const { data: jokes, error, isLoading } =
        useSWR<Joke[]>(API_URL, fetcher);

    const lista = jokes ?? [];

    return (
        <div>

            <h2 className="font-bold mb-3">
                Jokes App
            </h2>

            {isLoading && <p>A carregar...</p>}

            {error && <p>Erro ao carregar piadas.</p>}

            {lista.map(joke => (
                <div key={joke.id} className="mb-3">

                    <p>{joke.setup}</p>

                    <p className="mt-3">{joke.punchline}</p>

                    <Link
                        href={`/jokes/${joke.id}`}
                        className="inline-block mt-2 text-sm text-blue-700 underline hover:text-blue-900"
                    >
                        Detalhes
                    </Link>

                    <hr className="mt-2 border-gray-700" />

                </div>
            ))}

        </div>
    );
}
