import { Link } from 'react-router-dom';

const ADMIN_URL = import.meta.env.VITE_ADMIN_LOGIN_URL;

export default function About() {
    return (
        <main className="max-w-2xl mx-auto px-6 py-12 space-y-6">
            <Link to="/" className="text-sm text-accent-gold hover:underline inline-block">
                &larr; Back to Movies
            </Link>

            <h1 className="font-display text-5xl text-accent-gold text-firework">
                About us
            </h1>

            <p className="text-lg text-ink leading-relaxed">
                Great movies are meant to excite you! <span className="font-display text-2xl text-accent-gold text-firework">Fireworks</span> is
                where timeless favorites meet the biggest new releases, complete with real scores and honest
                reviews from verified critics so you can always find your next favorite watch!
            </p>


            <div className="pt-4 flex items-center gap-4">
                <a
                    href={ADMIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-lg bg-dark-red text-ink text-sm font-semibold hover:bg-bright-red transition"
                >
                    Critic &amp; Admin Login &rarr;
                </a>
            </div>
        </main>
    );
}
