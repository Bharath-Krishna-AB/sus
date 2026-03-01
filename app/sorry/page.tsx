"use client";

import { useState } from "react";
import confetti from "canvas-confetti";
import Link from "next/link";
import { ArrowLeft, Check, Frown, HeartHandshake, ShieldAlert } from "lucide-react";

export default function SorryPage() {
    const [angerLevel, setAngerLevel] = useState(50);
    const [forgiven, setForgiven] = useState(false);
    const [contractSigned, setContractSigned] = useState(false);

    // Derive state and styles from anger level
    const isSuperAngry = angerLevel > 80;
    const isKindaAngry = angerLevel > 40 && angerLevel <= 80;

    const getGif = () => {
        if (isSuperAngry) return "https://media.tenor.com/2mK1IqA07-UAAAAi/bear-angry.gif";
        if (isKindaAngry) return "https://media.tenor.com/2s_01U9C7JAAAAAi/milk-and-mocha-bear.gif";
        return "https://media.tenor.com/PZcOh_jNeqoAAAAi/milk-and.gif";
    };

    const getMessage = () => {
        if (isSuperAngry) return "I know I really messed up... and I'm so sorry! 😭";
        if (isKindaAngry) return "I'm really sorry. Please don't be mad at me... 🥺";
        return "I promise I'll do better! Can we be okay now? ❤️";
    };

    const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setAngerLevel(Number(e.target.value));
    };

    const handleForgive = () => {
        setForgiven(true);
        triggerConfetti();
    };

    const triggerConfetti = () => {
        confetti({
            particleCount: 150,
            spread: 100,
            origin: { y: 0.6 },
            colors: ['#ffe4e6', '#fb7185', '#e11d48']
        });
    };

    if (forgiven) {
        return (
            <main className="container" style={{ textAlign: 'center' }}>
                <div className="glass-card animate-float" style={{ maxWidth: '600px', width: '100%' }}>
                    <h1 style={{ fontSize: '3rem', color: 'var(--rose-600)', marginBottom: '1rem' }}>
                        Thank You! ❤️
                    </h1>
                    <p style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>
                        You're the best! I love you so much and promise to be better.
                    </p>

                    <img
                        src="https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif"
                        alt="Milk and Mocha Hug"
                        style={{ width: '100%', maxWidth: '300px', borderRadius: '16px', margin: '0 auto 2rem' }}
                    />

                    <div>
                        <Link href="/" className="btn btn-secondary">
                            <ArrowLeft size={18} />
                            Home
                        </Link>
                    </div>
                </div>
            </main>
        );
    }

    return (
        <main className="container">
            <Link href="/" style={{ position: 'absolute', top: '2rem', left: '2rem', color: 'var(--text-muted)' }} className="btn btn-secondary">
                <ArrowLeft size={18} /> Back
            </Link>

            <div className={`glass-card ${isSuperAngry ? 'animate-shake' : ''}`} style={{ maxWidth: '600px', width: '100%', transition: 'all 0.5s ease' }}>

                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <img
                        src={getGif()}
                        alt="Angry/Sad Bear"
                        style={{ width: '200px', height: '200px', margin: '0 auto', borderRadius: '16px' }}
                    />
                </div>

                <h1 style={{ fontSize: '2.2rem', marginBottom: '1rem', color: isSuperAngry ? 'var(--red-500)' : 'var(--rose-600)', textAlign: 'center' }}>
                    {getMessage()}
                </h1>

                <div style={{ margin: '3rem 0', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <label style={{ fontSize: '1.2rem', fontWeight: 600, display: 'flex', justifyContent: 'space-between' }}>
                        <span>How angry are you right now?</span>
                        <span style={{ color: 'var(--rose-500)' }}>{angerLevel}%</span>
                    </label>

                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={angerLevel}
                        onChange={handleSliderChange}
                        style={{
                            width: '100%',
                            height: '8px',
                            borderRadius: '999px',
                            background: `linear-gradient(to right, var(--rose-200) 0%, var(--rose-500) ${angerLevel}%, var(--gray-200) ${angerLevel}%)`,
                            appearance: 'none',
                            outline: 'none'
                        }}
                    />
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        <span>Not mad at all</span>
                        <span>Extremely Mad 😡</span>
                    </div>
                </div>

                {!isSuperAngry && (
                    <div style={{
                        marginTop: '2rem',
                        padding: '1.5rem',
                        backgroundColor: 'rgba(255, 228, 230, 0.5)',
                        borderRadius: '12px',
                        border: '1px solid var(--rose-200)',
                        textAlign: 'left',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '1rem'
                    }}>
                        <input
                            type="checkbox"
                            id="forgiveness-contract"
                            checked={contractSigned}
                            onChange={(e) => setContractSigned(e.target.checked)}
                            style={{
                                width: '24px',
                                height: '24px',
                                cursor: 'pointer',
                                accentColor: 'var(--rose-500)',
                                flexShrink: 0,
                                marginTop: '4px'
                            }}
                        />
                        <label htmlFor="forgiveness-contract" style={{ cursor: 'pointer', lineHeight: '1.5' }}>
                            <strong>The Forgiveness Contract:</strong> I hereby officially forgive you and promise not to bring this up in future arguments (terms and conditions apply). ❤️
                        </label>
                    </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2rem' }}>
                    <button
                        className="btn btn-primary"
                        onClick={handleForgive}
                        disabled={isSuperAngry || (!isSuperAngry && !contractSigned)}
                        style={{
                            opacity: (isSuperAngry || (!isSuperAngry && !contractSigned)) ? 0.5 : 1,
                            cursor: (isSuperAngry || (!isSuperAngry && !contractSigned)) ? 'not-allowed' : 'pointer',
                            width: '100%',
                            fontSize: '1.2rem',
                            padding: '1rem'
                        }}
                    >
                        {isSuperAngry ? (
                            <><ShieldAlert size={20} /> Too angry to forgive yet...</>
                        ) : (
                            <><HeartHandshake size={20} /> I forgive you</>
                        )}
                    </button>
                </div>

                {isSuperAngry && (
                    <p style={{ textAlign: 'center', color: 'var(--red-500)', marginTop: '1rem', fontSize: '0.9rem' }}>
                        *Please slide the anger down a bit so we can make up*
                    </p>
                )}
            </div>
        </main>
    );
}
