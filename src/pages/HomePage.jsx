import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DetailsPage from "./DetailsPage";


export default function Homepage () {

 const apiUrl = import.meta.env.VITE_BACKEND_URL;
const [games, setGames]= useState([]);


 const fetchData = () => {
     

        axios.get(`${apiUrl}/api/games`)
        .then ((res)=>{
           setGames(res.data.results);
            
        })

    }

    useEffect(()=>{
        fetchData();
    },[])

   
    return <>
    <h1 className="text-center">Lista Videogiochi</h1>
<div className="container">
       <div className="row">
    {games.map((game)=>{
        return (
            <div key={game.id} className="col-12 col-sm-6 col-md-4 col-lg-3 g-3 ">
             
           <div className="card">
      <img src={game.cover_image} className="card-img-top" alt="..."/>
      <div className="card-body">
    <h5 className="card-title">{game.title}</h5>
    
    <Link to={`/${game.id}`} className="btn btn-primary">Vai ai dettagli</Link>
  </div>
</div>
</div>


        )
        
    })}
    </div>
    </div>
    </>
}