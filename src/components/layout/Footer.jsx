/* Footer */
import React from 'react';

export default function Footer() {
  return (
    <footer>
      <p>
        © {new Date().getFullYear()} საბა მჭედლიშვილი · დამზადებულია{' '}
        <a href="https://react.dev" target="_blank" rel="noreferrer">React</a>-ით
      </p>
    </footer>
  );
}

