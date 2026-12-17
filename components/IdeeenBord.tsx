"use client";

import {useState} from "react";
import {useIdeeen} from "@/hooks/useIdeeen";
import {CATEGORIEEN, type Categorie} from "@/lib/ideeen";
import StemKnop from "@/components/StemKnop";

/**
 * Client Component: de gekozen categorie is client state (useState),
 * de ideeën zijn server state.
 * via local wordt ze opgenomen in de lijst. op de Vercel test gebeurt dat niet. Serverstate wordt daar niet opgehaald
 */
export default function IdeeenBord() {
    const [categorie, setCategorie] = useState<Categorie | null>(null);
    // TODO (React Query): gebruik isPending, isError en data van de query.
    // DONE
    // const ideeen = useIdeeen(categorie);
    const { isPending, isError, data } = useIdeeen(categorie);

    return (
        <section className="card">
            <h2>Ideeën</h2>

            <div className="filters">
                <button type="button" aria-pressed={categorie === null} onClick={() => setCategorie(null)}>
                    alle
                </button>
                {CATEGORIEEN.map((c) => (
                    <button key={c} type="button" aria-pressed={categorie === c} onClick={() => setCategorie(c)}>
                        {c}
                    </button>
                ))}
            </div>

            {isPending && <p>Ideeën worden geladen…</p>}
            {isError && <p className="fout">De ideeën konden niet worden geladen.</p>}
            {data && data.length === 0 && <p>Nog geen ideeën in deze categorie.</p>}
            {data && data.length > 0 && (
                <ul className="ideeen">
                    {data.map((idee) => (
                        <li key={idee.id}>
                            <div>
                                <strong>{idee.titel}</strong>
                                <span className="label">{idee.categorie}</span>
                            </div>
                            <StemKnop id={idee.id} stemmen={idee.stemmen}/>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}
