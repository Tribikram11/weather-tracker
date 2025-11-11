

function SearchBar({city, setCity, onSearch}){

    return <div className="search-bar">
    <input className="search-input" value={city}
    onChange={(e) => setCity(e.target.value)}
    type="text" placeholder="CITY" />
    <button onClick={onSearch} className="search-button">search</button>
    
    </div>
}

export default SearchBar;