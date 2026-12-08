'use client';

import { useRef, type ReactNode } from 'react';

export function ProfileToggle({ initials, children }: {
  initials: string;
  children: ReactNode;
}) {
  const details = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);

  return (
    <details
      ref={details}
      className="profile-toggle"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && details.current?.open) {
          event.preventDefault();
          details.current.open = false;
          trigger.current?.focus();
        }
      }}
    >
      <summary ref={trigger} className="profile-trigger" aria-label="Profile">
        <span className="profile-initials" aria-hidden="true">{initials}</span>
        <span className="profile-chevron" aria-hidden="true" />
      </summary>
      <div className="profile-panel">{children}</div>
    </details>
  );
}
