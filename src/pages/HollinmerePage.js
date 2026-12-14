import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect } from "react";
import HollinmereClub from "@/components/copypasteui/HollinmereClub";
import HollinmereEstate from "@/components/copypasteui/HollinmereEstate";
import HollinmereFooter from "@/components/copypasteui/HollinmereFooter";
import HollinmereHero from "@/components/copypasteui/HollinmereHero";
import HollinmereTastings from "@/components/copypasteui/HollinmereTastings";
import HollinmereWines from "@/components/copypasteui/HollinmereWines";
export default function HollinmerePage() {
    useEffect(() => {
        const previousTitle = document.title;
        const meta = document.querySelector('meta[name="description"]');
        const previousDescription = meta?.getAttribute("content");
        document.title = "Hollinmere Estate | Winery and vineyard";
        meta?.setAttribute("content", "Hollinmere Estate makes sparkling and still wines on forty acres of South Downs chalk. Taste them at the cellar door, Thursday to Sunday, 11 to 5.");
        return () => {
            document.title = previousTitle;
            if (previousDescription)
                meta?.setAttribute("content", previousDescription);
        };
    }, []);
    return (_jsxs("div", { className: "hollinmere min-h-screen bg-background text-foreground", children: [_jsx("a", { href: "#wines", className: "skip-link", children: "Skip to the wines" }), _jsx(HollinmereHero, {}), _jsx(HollinmereWines, {}), _jsx(HollinmereEstate, {}), _jsx(HollinmereTastings, {}), _jsx(HollinmereClub, {}), _jsx(HollinmereFooter, {})] }));
}
