import Image from 'next/image';
import Link from 'next/link';
import { auth, signOut } from 'app/auth';
import { ProfileToggle } from 'app/profile-toggle';

export default async function Page() {
  const session = await auth();
  const user = session?.user;
  const name = user?.name?.trim();
  const initials = name
    ? name.split(/\s+/).slice(0, 2).map((part) => Array.from(part)[0]).join('').toLocaleUpperCase()
    : user?.email?.[0]?.toLocaleUpperCase() || '?';

  return (
    <div className="auth-home">
      <nav className="auth-nav" aria-label="Account">
        {user ? (
          <ProfileToggle initials={initials}>
            <form action={async () => {
              'use server';
              await signOut({ redirectTo: '/' });
            }}>
              <button type="submit" className="profile-logout">Logout</button>
            </form>
          </ProfileToggle>
        ) : (
          <>
            <Link className="auth-nav-link" href="/login">Login</Link>
            <Link className="auth-nav-link auth-primary" href="/register">Register</Link>
          </>
        )}
      </nav>
      <main className="auth-home-content">
        <div className="home-portrait">
          <Image
            src="/home-portrait.webp"
            alt="Rick Sanchez on a boat under a pale moon"
            fill
            sizes="(max-width: 600px) 48vw, 256px"
            priority
            unoptimized
          />
        </div>
        <h1>{user ? (name ? `Welcome, ${name}` : 'Welcome back') : 'Next.js + Postgres Auth Starter'}</h1>
        {!user && <p>Sign in or create an account with your email and password.</p>}
        <p aria-label="Application version">this is ajelloul Relase</p>
      </main>
    </div>
  );
}
