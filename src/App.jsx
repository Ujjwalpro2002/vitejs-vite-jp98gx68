import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [movies, setMovies] = useState([])
  const [search, setSearch] = useState("")
  const apirul = "https://www.omdbapi.com/?i=tt3896198&apikey=ca09507a"

  const fetchMovie = async (title)=>{
    const response =  await fetch(`${apirul}&s=${title}`)
    const data = await response.json()
    setMovies(data.Search)


  }

  useEffect(()=>{
    //  fetchMovie("avengers")
  },[])
 
  return (
    <>
    <div className="mm">
      <h1 className="text-center text-5xl  font-bold p-8">MoviesPLEX</h1>
      <input className="border w-70 md:ml-85 md:w-150 h-15 text-3xl p-2 mx-auto ml-20 mt-10" value={search} onChange={(e)=> setSearch(e.target.value)} type="text"/>
      <button className="p-2 rounded-md cursor-pointer hover:bg-yellow-400 w-30 ml-38 md:ml-5 h-14 md:mt-0  bg-yellow-500 text-white mt-10" onClick={()=> fetchMovie(search)}>Search </button>
    <div className="main flex gap-5 justify-around flex-wrap ">
     {movies.map((movie)=>( 
       
       <div class="card w-60 border h-80 mt-45">
         
       
       <img  class="w-60 h-100" src={movie.Poster} alt=""/>
       <div className="info ">
       <h1> {movie.Title}</h1>
       <p>Year: {movie.Year}</p>
       </div>
       <button className="bg-blue-400 text-white rounded-lg cursor-pointer p-2">Watch Now</button>
       </div>
     ))}
     </div>
     </div>
     
    </>
  )
}

export default App
