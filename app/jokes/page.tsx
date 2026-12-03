
import { notFound } from "next/navigation";

interface Joke {
    id: number;
    type: string;
    setup: string;
    punchline: string;
}

export default async function JokeDetails({
    params,
}: {
    params: Promise<{ id: string }>;
}) {

    const { id } = await params;

    const response = await fetch(
        `https://jokes.pw.deisi.ulusofona.pt/api/jokes/${id}`,
        { cache: "no-store" }
    );

    if (!response.ok) {
        notFound();
    }

    const joke: Joke = await response.json();

    return (
        <div className="flex flex-col gap-4">

            <h2 className="text-xl font-bold">
                {joke.setup}
            </h2>

            <p className="text-lg">
                {joke.punchline}
            </p>

            <p className="text-sm text-gray-600">
                Tipo: {joke.type}
            </p>

        </div>
    );
}
