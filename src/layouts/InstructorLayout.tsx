import { useState, Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import ErrorBoundary from '../components/ErrorBoundary/ErrorBoundary';
import { PageSkeleton } from '../components/PageSkelton/PageSkelton';

function InstructorLayout() {
  const [attempt, setAttempt] = useState(0);
  const location = useLocation();

  return (
    <>
      <header className="instructor-layout-header">
        <h1>Instructor</h1>
      </header>
      <main className="instructor-layout">
        <ErrorBoundary onReset={() => setAttempt((prev) => prev + 1)}>
          <Suspense fallback={<PageSkeleton />}>
            <Outlet key={`${location.pathname}-${attempt}`} />
          </Suspense>
        </ErrorBoundary>
      </main>
    </>
  );
}

export default InstructorLayout;
