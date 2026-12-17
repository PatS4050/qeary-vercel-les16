import GeheimMelding from "@/components/GeheimMelding";
import IdeeenBord from "@/components/IdeeenBord";
import IdeeFormulier from "@/components/IdeeFormulier";

export default function Home() {
    return (
        <main>
            <header>
                <h1>Ideeënbord</h1>
                <p>Wat moet er beter of leuker aan de opleiding? Deel je idee en stem op je favorieten.</p>
            </header>
            <GeheimMelding/>
            <IdeeFormulier/>
            <IdeeenBord/>
        </main>
    );
}
