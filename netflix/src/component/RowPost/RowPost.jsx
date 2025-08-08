import React, { useEffect, useState } from 'react'
import './RowPost.css'
import axios from '../../constants/axios'
import {imageUrl,API_KEY} from "../../constants/Constants"
import YouTube from 'react-youtube'
function RowPost(props) {

  const [movie,setMovie]=useState([])
  const [urlId,setUrlId]=useState("")


  useEffect(()=>{
    axios.get(props.url).then(response=>{
      console.log(response.data.results);
      setMovie(response.data.results)
      
    })
  },[])

   const opts = {
      height: '390',
      width: '100%',
      playerVars: {
        // https://developers.google.com/youtube/player_parameters
        autoplay: 1,
      },
    };

    const handileMovie=(id)=>{
      // console.log(id);
      axios.get(`/movie/${id}/videos?api_key=${API_KEY}&language=en-US`).then(response=>{
        console.log(response.data);
        if (response.data.results.length!==0) {
          setUrlId(response.data.results[0])
        }
        
      })
      
    }
  return (
    <div className='row'>                                                                                                                                
      <h2>{props.title}</h2>
      <div className='posters'>
        {movie.map((obj)=>(

        <img onClick={()=>handileMovie(obj.id)} className={props.isSmall ? 'smallPoster' : 'poster'} src={`${imageUrl+obj.backdrop_path}`} alt="poster" />

        ))}
       
      </div>
     {urlId && <YouTube opts={opts} videoId={urlId.key} />}
    </div>
  )
}

export default RowPost
