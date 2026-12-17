import { lazy, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'

// The home page ships in the main bundle; every other page loads on first visit.
const About = lazy(() => import('./pages/About'))
const Article = lazy(() => import('./pages/Article'))
const Blog = lazy(() => import('./pages/Blog'))
const Book = lazy(() => import('./pages/Book'))
const Contact = lazy(() => import('./pages/Contact'))
const Expertise = lazy(() => import('./pages/Expertise'))
const NotFound = lazy(() => import('./pages/NotFound'))
const Procedure = lazy(() => import('./pages/Procedure'))
const Reviews = lazy(() => import('./pages/Reviews'))

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/expertise" element={<Expertise />} />
          <Route path="/expertise/:slug" element={<Procedure />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<Article />} />
          <Route path="/book" element={<Book />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}
