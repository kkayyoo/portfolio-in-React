import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'

export default function App() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <Hero />
      </main>
      <Footer />
    </>
  )
}
