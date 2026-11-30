import type { ReactNode } from "react";

// Site rule: every word is capitalized (CSS), except email addresses, which
// keep their case. Wraps any email in a string in <span class="email">.
const EMAIL_PATTERN = /([A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/g;

export function withEmails(text: string, keyBase = "e"): ReactNode[] {
  return text.split(EMAIL_PATTERN).map((part, i) =>
    i % 2 === 1 ? (
      <span key={`${keyBase}-${i}`} className="email">
        {part}
      </span>
    ) : (
      part
    ),
  );
}
