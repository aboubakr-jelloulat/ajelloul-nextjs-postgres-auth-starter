'use client';

import { useState, type FormEvent, type ReactNode } from 'react';
import { useFormState } from 'react-dom';

type FormProps = {
  action: (previous: string | null, data: FormData) => Promise<string | null>;
  children: ReactNode;
  registration?: boolean;
};

export function Form({ action, children, registration = false }: FormProps) {
  const [error, submit] = useFormState(action, null);

  function validatePasswords(form: HTMLFormElement) {
    if (!registration) return;
    const password = form.elements.namedItem('password') as HTMLInputElement;
    const confirmation = form.querySelector<HTMLInputElement>('#confirm-password')!;
    confirmation.setCustomValidity(
      confirmation.value && password.value !== confirmation.value
        ? 'Passwords must match.'
        : '',
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    validatePasswords(event.currentTarget);
    if (!event.currentTarget.reportValidity()) event.preventDefault();
  }

  return (
    <form
      action={submit}
      className="auth-form"
      onInput={(event) => validatePasswords(event.currentTarget)}
      onSubmit={handleSubmit}
    >
      {error && <p className="auth-error" role="alert">{error}</p>}
      {registration && (
        <div className="auth-field">
          <label htmlFor="name">Full name</label>
          <div className="auth-input-wrap">
            <svg className="auth-field-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <circle cx="12" cy="8" r="3" />
              <path d="M5 20v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2" />
            </svg>
            <input id="name" name="name" type="text" placeholder="Full name" autoComplete="name" maxLength={120} required />
          </div>
        </div>
      )}
      <div className="auth-field">
        <label htmlFor="email">Email</label>
        <div className="auth-input-wrap">
          <svg className="auth-field-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m4 7 8 6 8-6" />
          </svg>
          <input id="email" name="email" type="email" placeholder="Email address" autoComplete="email" required />
        </div>
      </div>
      <PasswordField
        id="password"
        name="password"
        label="Password"
        autoComplete={registration ? 'new-password' : 'current-password'}
      />
      {registration && (
        <PasswordField id="confirm-password" label="Confirm password" autoComplete="new-password" />
      )}
      <div className="auth-form-actions">{children}</div>
    </form>
  );
}

function PasswordField({ id, name, label, autoComplete }: {
  id: string;
  name?: string;
  label: string;
  autoComplete: string;
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="auth-field">
      <label htmlFor={id}>{label}</label>
      <div className="auth-input-wrap auth-password-wrap">
        <svg className="auth-field-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <rect x="5" y="10" width="14" height="11" rx="2" />
          <path d="M8 10V7a4 4 0 0 1 8 0v3" />
        </svg>
        <input id={id} name={name} type={visible ? 'text' : 'password'} placeholder={label} autoComplete={autoComplete} required />
        <button
          type="button"
          className="auth-password-toggle"
          aria-label={`${visible ? 'Hide' : 'Show'} ${label.toLowerCase()}`}
          aria-controls={id}
          onClick={() => setVisible(!visible)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
            <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z" />
            <circle cx="12" cy="12" r="2.5" />
            {visible && <path d="m4 4 16 16" />}
          </svg>
        </button>
      </div>
    </div>
  );
}
