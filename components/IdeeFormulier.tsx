"use client";

import {useActionState, useEffect, useState} from "react";
import {useQueryClient} from "@tanstack/react-query";
import {voegIdeeToeAction, type ToevoegResultaat} from "@/app/actions";
import {CATEGORIEEN} from "@/lib/ideeen";

const start: ToevoegResultaat = {status: "idle"};

export default function IdeeFormulier() {
    const queryClient = useQueryClient();
    const [titel, setTitel] = useState("");
    const [categorie, setCategorie] = useState("");

    // De verversing zit in deze client-actie, niet in een effect.
    // useActionState roept hem één keer per verzending aan; een effect zou in
    // ontwikkelmodus twee keer kunnen lopen.
    const [state, formAction, isPending] = useActionState(
        async (vorig: ToevoegResultaat, formData: FormData) => {
            const resultaat = await voegIdeeToeAction(vorig, formData);
            if (resultaat.status === "success") {
                await queryClient.invalidateQueries({queryKey: ["ideeen"]});
            }
            return resultaat;
        },
        start,
    );

    useEffect(() => {
        if (state.status === "success") {
            setTitel("");
            setCategorie("");
        }
    }, [state]);

    return (
        <section className="card">
            <h2>Nieuw idee</h2>
            <form action={formAction} noValidate>
                <input
                    name="titel"
                    aria-label="Titel"
                    placeholder="Wat is je idee?"
                    value={titel}
                    onChange={(event) => setTitel(event.target.value)}
                />
                <select
                    name="categorie"
                    aria-label="Categorie"
                    value={categorie}
                    onChange={(event) => setCategorie(event.target.value)}
                >
                    <option value="">Kies een categorie</option>
                    {CATEGORIEEN.map((optie) => (
                        <option key={optie} value={optie}>
                            {optie}
                        </option>
                    ))}
                </select>
                <button type="submit" disabled={isPending}>
                    {isPending ? "Bezig…" : "Delen"}
                </button>
                {state.status === "error" && (
                    <p className="fout" role="alert">{state.melding}</p>
                )}
                {state.status === "success" && (
                    <p className="gelukt">Je idee “{state.idee.titel}” staat op het bord.</p>
                )}
            </form>
        </section>
    );
}
