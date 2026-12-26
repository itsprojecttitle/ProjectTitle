import React from "react";
import CypherArtistsCarousel from "../components/CypherArtistsCarousel.jsx";

const ProjectBritania = () => {
    return (
        <section className="cypher-page">
            <div className="cypher-inner">
                <header className="cypher-heading">
                    <p className="cypher-eyebrow cypher-feature-label"><span>PROJECTTITLE ORIGINAL</span> · UK UNDERGROUND</p>
                    <h1>British Underground Cypher 2026<span aria-hidden="true">.</span></h1><p className="cypher-subtitle">Seven emerging artists. One original production.</p>
                </header>

                <div className="cypher-feature-video" id="watch">
                    <iframe
                        src="https://www.youtube-nocookie.com/embed/Qkn_FJuPQrw?rel=0"
                        title="ProjectTitle CYPHER — full video"
                        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                    />
                </div>

                <div className="cypher-watch-actions"><span>FULL CYPHER · PROJECTTITLE</span><a href="https://www.youtube.com/watch?v=Qkn_FJuPQrw" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a></div>

                <section className="cypher-credits" aria-label="Project credits">
                    <div className="cypher-credit-block cypher-credit-lineup">
                        <p className="cypher-eyebrow">Lineup</p>
                        <p>S3l · Rez · Yerki · Joutema · Antzz · Kyrxn · TkorTeko</p>
                    </div>
                    <div className="cypher-credit-grid">
                        <div className="cypher-credit-block">
                            <p className="cypher-eyebrow">Filmed and edited by</p>
                            <p>Samuel Apata</p>
                        </div>
                        <div className="cypher-credit-block">
                            <p className="cypher-eyebrow">Directed by</p>
                            <p>ProjectTitle</p>
                        </div>
                        <div className="cypher-credit-block">
                            <p className="cypher-eyebrow">Behind the scenes</p>
                            <p>Clueless, LT Music</p>
                        </div>
                        <div className="cypher-credit-block">
                            <p className="cypher-eyebrow">Director of photography</p>
                            <p>Shot_By_Az</p>
                        </div>
                        <div className="cypher-credit-block">
                            <p className="cypher-eyebrow">Social media</p>
                            <p>Supreme Blondie</p>
                        </div>
                    </div>
                </section>

                <CypherArtistsCarousel />
            </div>
        </section>
    );
};

export default ProjectBritania;
