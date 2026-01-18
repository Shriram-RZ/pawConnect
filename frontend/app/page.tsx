'use client';

import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';

export default function LandingPage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-cream flex flex-col font-inter overflow-x-hidden">
      {/* ================= NAVBAR ================= */}
      <nav className="container mx-auto px-6 py-6 flex items-center justify-between relative z-50">
        <div className="flex items-center gap-2">
          <span aria-hidden className="text-4xl">🐾</span>
          <span className="text-2xl font-poppins font-bold text-darkTeal tracking-tight">
            PawConnect
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-darkTeal font-medium">
          <a href="#features" className="hover:text-warmOrange transition-colors">Features</a>
          <a href="#about" className="hover:text-warmOrange transition-colors">About</a>
          <a href="#stories" className="hover:text-warmOrange transition-colors">Stories</a>
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <Link href="/dashboard" className="btn-primary">
              Go to Dashboard
            </Link>
          ) : (
            <>
              <Link href="/auth/login" className="hidden md:block font-semibold text-darkTeal hover:text-warmOrange transition-colors">
                Login
              </Link>
              <Link
                href="/auth/register"
                aria-label="Get started with PawConnect"
                className="btn-primary shadow-lg shadow-warmOrange/30 hover:shadow-xl hover:shadow-warmOrange/40 transform hover:-translate-y-0.5 transition-all"
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* ================= HERO ================= */}
      <main className="flex-grow relative">
        {/* Background blobs */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-warmOrange/20 to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 -z-10 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-softRed/10 to-transparent rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 -z-10"></div>

        <section className="container mx-auto px-6 pt-12 pb-24 md:pt-20 md:pb-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* LEFT CONTENT */}
            <div className="space-y-8 relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full border border-warmOrange/20 shadow-sm">
                <span aria-hidden className="text-xl animate-bounce-slow">🦴</span>
                <span className="text-sm font-semibold text-darkTeal/80">
                  #1 Trusted Pet Care Platform
                </span>
              </div>

              <h1 className="text-5xl md:text-7xl font-poppins font-bold text-darkTeal leading-[1.1] tracking-tight">
                Little Pets for a <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-warmOrange to-softRed">
                  Big Heart ❤️
                </span>
              </h1>

              <p className="text-xl text-darkTeal/70 leading-relaxed max-w-lg">
                Your all-in-one companion for pet adoption, veterinary care, and AI-powered health monitoring.
                Give them the love they deserve.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  href="/auth/register"
                  aria-label="Adopt a pet"
                  className="btn-primary text-center text-lg px-8 py-4 shadow-xl shadow-warmOrange/30 hover:shadow-2xl hover:shadow-warmOrange/40"
                >
                  Adopt a Pet 🐕
                </Link>
                <Link
                  href="/clinics"
                  aria-label="Find nearby veterinary clinics"
                  className="btn-outline text-center text-lg px-8 py-4 bg-white/50 backdrop-blur-sm hover:bg-white"
                >
                  Find a Clinic 🏥
                </Link>
              </div>

              {/* SOCIAL PROOF */}
              <div className="pt-8 flex items-center gap-6 text-sm font-medium text-darkTeal/60">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-cream bg-gray-200 flex items-center justify-center">
                      <span aria-hidden className="text-xl">👤</span>
                    </div>
                  ))}
                  <div className="w-10 h-10 rounded-full border-2 border-cream bg-warmOrange text-white flex items-center justify-center">
                    +2k
                  </div>
                </div>
                <p>Happy pet owners joined this month</p>
              </div>
            </div>

            {/* RIGHT VISUAL */}
            <div className="relative lg:h-[600px] flex items-center justify-center perspective-1000">
              <div className="relative w-full max-w-md aspect-[4/5] bg-white rounded-[3rem] p-4 shadow-2xl transform rotate-3 hover:rotate-0 transition-all duration-700 ease-out group border-4 border-white/80 z-20">
                <div aria-hidden className="absolute -top-12 -right-12 text-8xl animate-float">🐾</div>
                <div aria-hidden className="absolute top-1/2 -left-16 text-6xl animate-float delay-1500">🦴</div>

                <div className="h-full w-full rounded-[2.5rem] overflow-hidden bg-cream">
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  >
                    <source src="/video/background.mp4" type="video/mp4" />
                  </video>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= FEATURES ================= */}
        <section id="features" className="py-24 bg-white/50 backdrop-blur-sm">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-4xl font-poppins font-bold text-darkTeal mb-4">
                Everything Your Pet Needs
              </h2>
              <p className="text-darkTeal/60 text-lg">
                Technology, care, and love — all in one place.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <FeatureCard
                icon="🏠"
                title="Easy Adoption"
                desc="Discover nearby pets using map-based search and verified shelters."
                color="bg-warmOrange/10"
              />
              <FeatureCard
                icon="🏥"
                title="Vet Booking"
                desc="Book appointments instantly with trusted clinics near you."
                color="bg-softRed/10"
              />
              <FeatureCard
                icon="🤖"
                title="AI Health Assistant"
                desc="Personalized health tips and reminders powered by AI."
                color="bg-darkTeal/10"
              />
            </div>
          </div>
        </section>
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="bg-white pt-20 pb-10 border-t border-gray-100">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-16">
            <div className="max-w-md text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-6">
                <span aria-hidden className="text-3xl">🐾</span>
                <span className="text-xl font-poppins font-bold text-darkTeal">
                  PawConnect
                </span>
              </div>
              <p className="text-darkTeal/60">
                Making pet care accessible, smart, and full of love.
              </p>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-darkTeal/50">
            <p>© 2024 PawConnect. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-darkTeal">Privacy</a>
              <a href="#" className="hover:text-darkTeal">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ================= FEATURE CARD ================= */

function FeatureCard({
  icon,
  title,
  desc,
  color
}: {
  icon: string;
  title: string;
  desc: string;
  color: string;
}) {
  return (
    <div className="bg-white rounded-[2rem] p-8 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-2 border border-gray-50">
      <div className={`w-16 h-16 rounded-2xl ${color} flex items-center justify-center text-3xl mb-6`}>
        <span aria-hidden>{icon}</span>
      </div>
      <h3 className="text-2xl font-poppins font-bold text-darkTeal mb-3">
        {title}
      </h3>
      <p className="text-darkTeal/60 leading-relaxed">
        {desc}
      </p>
    </div>
  );
}
