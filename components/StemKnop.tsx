"use client";

import {useMutation, useQueryClient} from "@tanstack/react-query";
import {stemOpIdee} from "@/app/actions";

/**
 * stemOpIdee geeft het bijgewerkte idee terug, of gooit een Error
 * ("Dit idee bestaat niet (meer)."). useMutation zet dat op isError/error.
 */
export default function StemKnop({id, stemmen}: { id: string; stemmen: number }) {
    const queryClient = useQueryClient();
    const {mutate, isPending, isError, error, isSuccess, data} = useMutation({
        mutationFn: (ideeId: string) => stemOpIdee(ideeId),
        onSuccess: () => queryClient.invalidateQueries({queryKey: ["ideeen"]}),
    });

    return (
        <div className="stem">
            <button
                type="button"
                onClick={() => mutate(id)}
                disabled={isPending}
                aria-label={`Stem op dit idee, nu ${stemmen} ${stemmen === 1 ? "stem" : "stemmen"}`}
            >
                ▲ {stemmen}
            </button>
            {isError && (
                <p className="fout" role="alert">
                    {error instanceof Error ? error.message : "Stemmen is mislukt."}
                </p>
            )}
            {isSuccess && data && (
                <p className="gelukt">
                    Gestemd. Nu {data.stemmen} {data.stemmen === 1 ? "stem" : "stemmen"}.
                </p>
            )}
        </div>
    );
}
