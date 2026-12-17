"use client";

import {useQuery} from "@tanstack/react-query";
import type {GeheimResultaat} from "@/lib/geheim";

export default function GeheimMelding() {
    const {data, isPending, isError} = useQuery({
        queryKey: ["geheim"],
        queryFn: async ({signal}) => {
            const response = await fetch("/api/geheim", {signal});
            if (!response.ok) {
                throw new Error(`Status ${response.status}`);
            }
            return response.json() as Promise<GeheimResultaat>;
        },
    });

    if (isPending) {
        return <p className="geheim">Het geheim wordt gecontroleerd…</p>;
    }
    if (isError || !data) {
        return <p className="geheim dicht" role="alert">De status van het geheim kon niet worden opgehaald.</p>;
    }
    if (data.ontgrendeld) {
        return <p className="geheim open">{data.boodschap}</p>;
    }
    return <p className="geheim dicht">{data.melding}</p>;
}
