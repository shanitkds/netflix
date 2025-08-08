import React, { useEffect, useState } from 'react'
import {API_KEY,imageUrl} from "../../constants/Constants"
import axios from '../../constants/axios'
import './Banner.css'

function Banner() {
const [movie,setMovie]=useState()

  useEffect(()=>{
    axios.get(`/trending/all/week?api_key=${API_KEY}&language=en-US`).then((response)=>{
      // console.log(response.data.results[0]);
      setMovie(response.data.results[8])
      
    })
  },[])
  return (
<div className='banner' style={{ backgroundImage: `url(${movie ? imageUrl + movie.backdrop_path : ""})` }}>
      <div className='content'>
        <h1 className='movie-name'>{movie?.title}</h1>
        <div className='banner-buttons'>
            <button className='btn'>Play</button>
            <button className='btn'>My List</button>
        </div>
        <h1 className='discription'>{movie?.overview}</h1>
      </div>
      <div className="fade"></div>
    </div>
  )
}

export default Banner
