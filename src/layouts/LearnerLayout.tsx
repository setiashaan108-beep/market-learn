import { useState, Suspense } from 'react';
import { Outlet, useLocation, Link } from 'react-router-dom';
import ErrorBoundary from '../components/ErrorBoundary/ErrorBoundary';
import { PageSkeleton } from '../components/PageSkelton/PageSkelton';

function LearnerLayout() {
  const [attempt, setAttempt] = useState(0);
  const location = useLocation();

  return (
    <>
      <header className="learner-layout-header">
        <h1>Learner</h1>
        <Link to="/app/profile">Profile</Link>
        <Link to="/app">Dashboard</Link>
        <Link to="/admin">Admin</Link>
      </header>
      <main className="learner-layout">
        <ErrorBoundary onReset={() => setAttempt((prev) => prev + 1)}>
          <Suspense fallback={<PageSkeleton />}>
            <Outlet key={`${location.pathname}-${attempt}`} />
          </Suspense>
        </ErrorBoundary>
      </main>
    </>
  );
}

export default LearnerLayout;
