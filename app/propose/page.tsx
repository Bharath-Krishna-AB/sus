"use client";

import { useState, useRef, useEffect } from "react";
import confetti from "canvas-confetti";
import Link from "next/link";
import { ArrowLeft, Check, Heart } from "lucide-react";

export default function ProposePage() {
    const [accepted, setAccepted] = useState(false);
    const [noCount, setNoCount] = useState(0);
    const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
    const [reasons, setReasons] = useState<{ id: number; text: string; left: number; delay: number }[]>([]);
    const noBtnRef = useRef<HTMLButtonElement>(null);

    const phrases = [
        "No",
        "Are you sure?",
        "Really sure?",
        "Think again!",
        "Last chance!",
        "Surely not?",
        "You might regret this!",
        "Give it another thought!",
        "Are you absolutely certain?",
        "This could be a mistake!",
        "Have a heart!",
        "Don't be so cold!",
        "Change of heart?",
        "Wouldn't you reconsider?",
        "Is that your final answer?",
        "You're breaking my heart ;("
    ];

    const loveReasons = [
        "Your beautiful smile",
        "The way you laugh",
        "Your kindness",
        "How you support me",
        "Your sparkling eyes",
        "Your warm hugs",
        "Your brilliant mind",
        "Everything about you"
    ];

    useEffect(() => {
        if (accepted) return;

        // Spawn floating reasons periodically
        const spawnInterval = setInterval(() => {
            const text = loveReasons[Math.floor(Math.random() * loveReasons.length)];
            const newReason = {
                id: Date.now(),
                text,
                left: Math.random() * 80 + 10, // 10% to 90% across screen
                delay: 0
            };

            setReasons(prev => [...prev.slice(-15), newReason]); // Keep max 15 on screen
        }, 1500);

        return () => clearInterval(spawnInterval);
    }, [accepted]);

    const handleNoClick = () => {
        setNoCount(noCount + 1);
        moveNoButton();
    };

    const handleNoHover = () => {
        // Only start moving after a few clicks to make it fun
        if (noCount > 2) {
            moveNoButton();
        }
    };

    const moveNoButton = () => {
        if (!noBtnRef.current) return;

        // Set fixed position if it hasn't been set yet
        if (noBtnRef.current.style.position !== 'fixed') {
            const rect = noBtnRef.current.getBoundingClientRect();
            noBtnRef.current.style.position = 'fixed';
            // keep it around where it was
            setNoPosition({ x: rect.left, y: rect.top });
        }

        const x = Math.random() * (window.innerWidth - 150);
        const y = Math.random() * (window.innerHeight - 50);

        setNoPosition({ x, y });
    };

    const handleYesClick = () => {
        setAccepted(true);
        triggerConfetti();
    };

    const triggerConfetti = () => {
        const duration = 5 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

        const interval: any = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
        }, 250);
    };

    if (accepted) {
        return (
            <main className="container" style={{ textAlign: 'center' }}>
                <div className="glass-card animate-float" style={{ maxWidth: '600px', width: '100%' }}>
                    <h1 style={{ fontSize: '3rem', color: 'var(--rose-600)', marginBottom: '1rem' }}>
                        Yayyyyy! ❤️
                    </h1>
                    <p style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>
                        I knew you'd say yes! You make me the happiest person alive.
                    </p>

                    <img
                        src="https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif"
                        alt="Milk and Mocha Kisses"
                        style={{ width: '100%', maxWidth: '300px', borderRadius: '16px', margin: '0 auto 2rem' }}
                    />

                    <div>
                        <Link href="/" className="btn btn-secondary">
                            <ArrowLeft size={18} />
                            Back Home
                        </Link>
                    </div>
                </div>
            </main>
        );
    }

    const yesButtonSize = Math.min(1 + (noCount * 0.2), 3); // Grow up to 3x

    return (
        <main className="container" style={{ position: 'relative', overflow: 'hidden' }}>
            {reasons.map(reason => (
                <div
                    key={reason.id}
                    className="floating-reason"
                    style={{ left: `${reason.left}%` }}
                >
                    {reason.text} ❤️
                </div>
            ))}

            <Link href="/" style={{ position: 'absolute', zIndex: 50, top: '2rem', left: '2rem', color: 'var(--text-muted)' }} className="btn btn-secondary">
                <ArrowLeft size={18} /> Back
            </Link>

            <div className="glass-card" style={{ maxWidth: '800px', width: '100%', minHeight: '500px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', zIndex: 10 }}>

                <img
                    src="https://media.tenor.com/_HNNbH_hQ-MAAAAi/mocha-bear-hearts.gif"
                    alt="Cute Bear"
                    style={{ width: '200px', height: '200px', marginBottom: '2rem' }}
                />

                <h1 style={{ fontSize: '2.5rem', marginBottom: '3rem', color: 'var(--rose-600)' }}>
                    Prapanja, will you be mine?
                </h1>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap', width: '100%' }}>
                    <button
                        className="btn btn-primary"
                        style={{
                            transform: `scale(${yesButtonSize})`,
                            transformOrigin: 'center center',
                            zIndex: 10,
                            transition: 'transform 0.3s ease'
                        }}
                        onClick={handleYesClick}
                    >
                        <Check size={20} />
                        Yes!
                    </button>

                    <button
                        ref={noBtnRef}
                        className="btn btn-secondary"
                        onClick={handleNoClick}
                        onMouseEnter={handleNoHover}
                        style={noBtnRef.current?.style.position === 'fixed' ? {
                            left: `${noPosition.x}px`,
                            top: `${noPosition.y}px`,
                            zIndex: 9999
                        } : {}}
                    >
                        {phrases[Math.min(noCount, phrases.length - 1)]}
                    </button>
                </div>
            </div>
        </main>
    );
}
