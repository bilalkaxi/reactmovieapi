import MovieCard from "../components/MovieCard"
import { useState } from "react"
export default function Home(){
    const [searchQuery,setSearchQuery] = useState("")
    const movies = [
        {id : 1, title: "Angry birds", release_date: "2020"},
        {id : 2, title: "Angry birds 2", release_date: "2021"},
        {id : 3, title: "Angry birds 3", release_date: "2022"},
        {id : 4, title: "Angry birds 4", release_date: "2023"}
    ]
    const handleSearch = (e)=> {
        e.preventDefault()
        alert(searchQuery)
        setSearchQuery("")
    }
    return(
    <>
        <div className="home">
            <form action="" onSubmit={handleSearch} className="search-form">
                <input type="text" placeholder="Search for a movie... " className="search-input" value={searchQuery} onChange={(e)=> setSearchQuery(e.target.value)}/>
                <button className="search-btn">Search</button>
            </form>
            <div className="movies-grid">
                {movies.map(movie=> 
                    (movie.title.toLowerCase().startsWith(searchQuery) && <MovieCard key={movie.id} movie={movie}/>)
                )}
            </div>
        </div>
    </>
    )
}