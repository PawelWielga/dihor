import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ErrorBoundary from './components/layout/ErrorBoundary.jsx';
import Navbar from './components/layout/Navbar.jsx';
import ScrollToTop from './components/layout/ScrollToTop.jsx';
import ScrollToTopOnNavigate from './components/layout/ScrollToTopOnNavigate.jsx';
import SkipLink from './components/layout/SkipLink.jsx';
import StatusBar from './components/layout/StatusBar.jsx';

const Home = lazy(() => import('./components/pages/Home.jsx'));
const BlogIndex = lazy(() => import('./components/pages/BlogIndex.jsx'));
const BlogPost = lazy(() => import('./components/pages/BlogPost.jsx'));
const ProjectDetails = lazy(() => import('./components/pages/ProjectDetails.jsx'));
const NotFound = lazy(() => import('./components/pages/NotFound.jsx'));

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <div className="app-bg" aria-hidden="true" />
      <SkipLink />
      <ScrollToTopOnNavigate />
      <Navbar />
      <ErrorBoundary>
        <main id="main-content" tabIndex={-1}>
          <Suspense fallback={<div className="suspense-fallback" />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/project/:id" element={<ProjectDetails />} />
              <Route path="/blog" element={<BlogIndex />} />
              <Route path="/blog/:id" element={<BlogPost />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
      </ErrorBoundary>
      <StatusBar />
      <ScrollToTop />
    </BrowserRouter>
  );
}

export default App;
