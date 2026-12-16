import Header from './components/Header'
import About from './components/About'
import Skills from './components/Skills'
import Qualities from './components/Qualities'
import Experience from './components/Experience'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-slate-100">
      <Header />
      <main className="max-w-3xl mx-auto p-4 flex flex-col gap-6">
        <About />
        <Skills />
        <Qualities />
        <Experience />
      </main>
      <Footer />
    </div>
  );
}

export default App;