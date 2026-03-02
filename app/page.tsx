"use client"
import Link from "next/link";
import { Heart, HeartCrack } from "lucide-react";

export default function Home() {
  return (
    <main className="container">
      <div className="glass-card animate-float" style={{ maxWidth: '600px', width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
          <div style={{
            width: '180px',
            height: '180px',
            borderRadius: '50%',
            overflow: 'hidden',
            border: '6px solid white',
            boxShadow: '0 12px 32px rgba(225, 29, 72, 0.25)',
            backgroundColor: 'var(--rose-100)'
          }}>
            <img
              src="/prapanja.jpg"
              alt="Prapanja"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        </div>

        <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--rose-600)' }}>
          Welcome, Prapanja ❤️
        </h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '3rem' }}>
          What would you like to do today?
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'center' }}>
          <Link href="/propose" className="btn btn-primary animate-pulse-heart" style={{ width: '100%', maxWidth: '300px', fontSize: '1.2rem', padding: '1rem' }}>
            <Heart size={24} fill="currentColor" />
            Will you be mine?
          </Link>

          <Link href="/sorry" className="btn btn-secondary" style={{ width: '100%', maxWidth: '300px', fontSize: '1.2rem', padding: '1rem' }}>
            <HeartCrack size={24} />
            I'm really sorry...
          </Link>
        </div>
      </div>
    </main>
  );
}
