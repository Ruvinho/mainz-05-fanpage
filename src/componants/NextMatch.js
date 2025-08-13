import React, { useState, useEffect } from "react";

export default function NextMatch() {
    const [match, setMatch] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch("https://api.openligadb.de/getnextmatchbyleagueteam/4821/81")
            .then((res) => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.json();
            })
            .then((data) => {
                setMatch(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Fehler beim Abruf:", err);
                setError(err);
                setLoading(false);
            });
    }, []);

    if (loading) return <p>Lade nächstes Spiel…</p>;
    if (error) return <p>Fehler: {error.message}</p>;
    if (!match) return <p>Kein Spiel gefunden.</p>;

    const date = new Date(match.matchDateTime);
    const datum = date.toLocaleDateString("de-DE", {
        weekday: "short",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
    });
    const uhrzeit = date.toLocaleTimeString("de-DE", {
        hour: "2-digit",
        minute: "2-digit",
    });

    return (
        <div className="next-match">
            <h2>Nächstes Spiel | {match.leagueName} {match.leagueSeason}</h2>
            <p>
                {match.team1.teamName} vs. {match.team2.teamName}
            </p>
            <p>
                📅 {datum} ⏰ {uhrzeit}
            </p>
            {match.groupName && <p>Spieltag: {match.groupName}</p>}
        </div>
    );
}
