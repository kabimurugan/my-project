import Article from "./components/Article"
import Aside from "./components/Aside"
import Footer from "./components/Footer"
import Header from "./components/Header"
import Hero from "./components/Hero"
import Navbar from "./components/Navbar"
import TableSection from "./components/TableSection"

function App() {

  return (
    <>
      <Navbar />
      <Header />
      <Hero />
      <div className="flex flex-col min-w-full mx-auto md:flex-row p-6">
        <div className='flex-1 space-y-6'>
          <Article />
          <TableSection />
          </div>
        <Aside />
      </div>
      <Footer />
    </>
  )
}

export default App
