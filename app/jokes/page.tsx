
import { Suspense } from "react";
import Jokes from "@/app/componentes/Jokes";

export default function JokesPage() {

    return (
        <div className="flex flex-col gap-5">

            <Suspense fallback={<p>A carregar jokes...</p>}>
                <Jokes />
            </Suspense>

        </div>
    );
}
