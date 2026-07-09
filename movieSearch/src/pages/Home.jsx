import { useState } from 'react'
import axios from 'axios'
import '../App.css'
import Input from '../components/Input';
import Button from '../components/Button';
import Card from '../components/Card';

function Home() {
  const [movie,setMovie]=useState("");
  const [showMovie,setShowMovie]=useState([]);
  const API_KEY=import.meta.env.VITE_MOVIE_API;
  const BASE_URL="https://api.themoviedb.org/3";
  const getMovie=async(movie)=>{
    try{
      const res=await axios.get(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${movie}`)
      setShowMovie(res.data.results||[]);
    }
    catch(err){
      console.log(err);
      throw err;  
    }
  }
  return (
    <>
      <h1>Movie Explorer</h1>
      <div className='search'>
        <Input movie={movie} setMovie={setMovie}/>
        <Button getMovie={getMovie} movie={movie}  />
      </div>
      <div>
        <Card showMovie={showMovie}/>
      </div>
    </>
  )
}

export default Home
