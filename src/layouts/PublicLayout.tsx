import { useState, Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import PublicNavbar from '../components/public/PublicNavbar';
import PublicFooter from '../components/public/PublicFooter';
import ErrorBoundary from '../components/ErrorBoundary/ErrorBoundary';
import { PageSkeleton } from '../components/PageSkelton/PageSkelton';
import './PublicLayout.css';

function PublicLayout() {
  const [attempt, setAttempt] = useState(0);
  const location = useLocation();

  return (
    <>
      <div className="public-layout">
        <header>
          <PublicNavbar />
        </header>

        <main>
          <ErrorBoundary onReset={() => setAttempt((prev) => prev + 1)}>
            <Suspense fallback={<PageSkeleton />}>
              <Outlet key={`${location.pathname}-${attempt}`} />
            </Suspense>
          </ErrorBoundary>
        </main>

        <footer className="public-footer">
          <PublicFooter />
        </footer>
      </div>
    </>
  );
}

export default PublicLayout;
