import React from 'react';
import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { PageShell } from '../components/layout/PageShell';

export const NotFoundPage: React.FC = () => (
  <PageShell title="404 — Uncharted Sector" description="The requested orbital sector does not exist.">
    <div className="holo-panel mx-auto mt-16 max-w-lg rounded-3xl p-10 text-center">
      <Compass className="mx-auto h-12 w-12 text-lavender" />
      <p className="mt-4 font-mono text-xs uppercase tracking-widest text-lavender">ERROR 404 // DEEP VOID</p>
      <h1 className="mt-2 font-display text-3xl font-bold text-stardust">Uncharted Orbital Sector</h1>
      <p className="mt-2 text-sm text-muted">
        The coordinates you entered drift outside mapped NEBULA space. Return to the central star system.
      </p>
      <Link to="/" className="btn-primary-cosmic mt-6 text-sm">
        <span>Return to Home Universe</span>
      </Link>
    </div>
  </PageShell>
);

export default NotFoundPage;
