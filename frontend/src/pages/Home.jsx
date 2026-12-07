import { Link } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";

export default function Home() {
    const { isLoggedIn } = useAuth();

    return (
        <div className="home">
            <section className="hero">
                <img className="hero-turtle" src="/images/turtle.png" alt="Mascota IT Vlogs" />

                <div className="hero-center">
                    <img className="hero-logo" src="/images/logo.png" alt="IT Vlogs" />
                    <img className="hero-vlogs" src="/images/vlogs.png" alt="" />
                    <img className="hero-drawing" src="/images/desen.png" alt="" />
                </div>

                <img className="hero-selfie" src="/images/selfie.png" alt="" />
            </section>

            <section className="welcome-banner">
                <h1>Bine ai venit la platforma de vloguri a departamentului IT!</h1>
            </section>

            <section className="home-cta">
                <img className="cta-selfie" src="/images/selfie.png" alt="" />

                <div className="cta-content">
                    <h2>Ai gasit 50 de lei random pe strada? Te-ai intalnit cu Spider-Man la volei?</h2>
                    <p>Posteaza momentele tale random si vezi cum urci pe leaderboard</p>
                    <div className="cta-buttons">
                        <Link to="/vlogs" className="primary-button">Vezi vlogurile</Link>
                        {isLoggedIn ? (
                            <Link to="/profile" className="secondary-button">Posteaza un vlog</Link>
                        ) : (
                            <Link to="/register" className="secondary-button">Alatura-te</Link>
                        )}
                    </div>
                </div>

                <img className="cta-turtle" src="/images/turtle.png" alt="" />
            </section>
        </div>
    );
}