import Link from 'next/link';
import { Form } from 'app/form';
import { signIn } from 'app/auth';
import { SubmitButton } from 'app/submit-button';

export default function Login() {
  return (
    <main className="auth-shell">
      <section className="auth-content" aria-labelledby="auth-title">
        <header className="auth-heading">
          <h1 id="auth-title">Welcome back</h1>
          <p>Sign in to access your account.</p>
        </header>
        <Form
          action={async (_previous: string | null, formData: FormData) => {
            'use server';
            await signIn('credentials', {
              redirectTo: '/',
              email: formData.get('email') as string,
              password: formData.get('password') as string,
            });
            return null;
          }}
        >
          <SubmitButton>Sign In</SubmitButton>
          <p className="auth-footer">
            Don&apos;t have an account? <Link href="/register">Create Account</Link>
          </p>
        </Form>
      </section>
    </main>
  );
}
