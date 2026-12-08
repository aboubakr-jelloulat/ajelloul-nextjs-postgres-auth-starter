import Link from 'next/link';
import { Form } from 'app/form';
import { signIn } from 'app/auth';
import { createUser, getUser } from 'app/db';
import { SubmitButton } from 'app/submit-button';

export default function Register() {
  async function register(_previous: string | null, formData: FormData) {
    'use server';
    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '');
    const password = String(formData.get('password') ?? '');

    if (!name || name.length > 120) return 'Enter a full name up to 120 characters.';
    if ((await getUser(email)).length) return 'An account already exists for this email.';

    await createUser(email, password, name);
    await signIn('credentials', { email, password, redirectTo: '/' });
    return null;
  }

  return (
    <main className="auth-shell">
      <section className="auth-content" aria-labelledby="auth-title">
        <header className="auth-heading">
          <h1 id="auth-title">Create your account</h1>
          <p>Sign up with your email and password.</p>
        </header>
        <Form action={register} registration>
          <SubmitButton>Create Account</SubmitButton>
          <p className="auth-footer">
            <Link href="/login">‹ Back to Login</Link>
          </p>
        </Form>
      </section>
    </main>
  );
}
