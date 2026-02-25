import './App.css'
import Heading from './components/heading.jsx'
import Choose from './components/choose.jsx'
import Article from './components/article.jsx'
import Footer from './components/footer.jsx'

function App() {
  

  return (
    <>
      <main className="container">
        <Heading />

        <Choose />

        <Article />
        
        <Footer />
      </main>
    </>
  )
}

export default App
