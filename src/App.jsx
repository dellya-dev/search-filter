
import { useState } from 'react'
import './App.css'
import SearchFilter from './components/SearchFilter'

function App() {
  const [searchTerm, setSearchTerm] = useState("")

  const books = [
    "React",
    "JavaScript",
    "CSS",
    "HTML",
    "Node.js"
  ]

  const filteredBooks = books.filter((book) =>
    book.toLowerCase().includes(searchTerm.toLowerCase()))
 
  return (
    <>
      <SearchFilter
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        filteredBooks={filteredBooks}
        books={books}
      />
    </>
  )
}

export default App
