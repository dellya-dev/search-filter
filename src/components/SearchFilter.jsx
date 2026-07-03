function SearchFilter({ searchTerm, setSearchTerm, filteredBooks, books }) {

  return (
    <div style={{marginTop: "80px"}}>
      <input
        type="text"
        placeholder="Search Here..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <ul style={{marginLeft: "auto", marginRight: "auto"}}>
        {searchTerm === ""
          ? books.book === ""
          : filteredBooks.map((book, index) => (
            <ul 
              key={index}>{book}</ul>
          ))}
      </ul>
    </div>
  )
}

export default SearchFilter