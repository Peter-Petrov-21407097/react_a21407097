import Jokes from "@/app/componentes/Jokes";

export const dynamic = "force-dynamic";

export default function JokesPage() {

    return (
        <div className="flex flex-col gap-5">
            <Jokes />
        </div>
    );
}