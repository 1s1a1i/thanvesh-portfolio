import { MotionConfig } from 'framer-motion';
import { Dock } from './components/Dock';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Home } from './pages/Home';

export default function App() {
  return (
    // "user" makes every Framer Motion animation respect the OS reduced-motion setting.
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-purple focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="min-h-screen">
        <ErrorBoundary fallback={<p className="p-10 text-center text-muted">This section could not be displayed.</p>}>
          <Home />
        </ErrorBoundary>
      </main>
      <Footer />
      <Dock />
    </MotionConfig>
  );
}
