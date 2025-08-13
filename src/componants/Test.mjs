import React, { useEffect, useState } from "react";

export default function NextMatchTeam() {
    const [match, setMatch] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("https://api.openligadb.de/getnextmatchbyleagueteam/4821/81")
            .then((res) => res.json())
            .then((data) => {
                setMatch(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Fehler beim Laden:", err);
                setLoading(false);
            });
    }, []);

    if (loading) return (<div>Lade nächstes Spiel…</div>);
    if (!match) return (<div>Kein Spiel gefunden</div>);

    const date = new Date(match.matchDateTime);

    return (
        <div>
            <h2>Nächstes Spiel</h2>
            <p>
                {match.team1.teamName} vs. {match.team2.teamName}
            </p>
            <p>
                📅 {date.toLocaleDateString("de-DE")} ⏰ {date.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })}
            </p>
        </div>
    );
}