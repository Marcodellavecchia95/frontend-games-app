import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";


export default function DetailsPage (){
     const apiUrl = import.meta.env.VITE_BACKEND_URL;
const [game, setGame]= useState({});
const {id} = useParams();


 const fetchData = () => {
     

        axios.get(`${apiUrl}/api/games/${id}`)
        .then ((res)=>{

         
            
           setGame(res.data.results);
            
        })

    }

    useEffect(()=>{
        fetchData();
    },[])

   
    return <>
    <h1 className="text-center">Dettagli Videogioco</h1>
<div className="container">
       <div className="row justify-content-center">
    

            <div className="col-12 col-sm-6 col-md-4 col-lg-3 g-3 ">
             
           <div className="card">
      <img src={game.cover_image} className="card-img-top" alt="..."/>
      <div className="card-body">
    <h5 className="card-title">{game.title}</h5>
     <p className="card-text">{game.description}</p>
     <p className="card-text"><strong>Data d'uscita: </strong>{game.release_date}</p>
     <p className="card-text"><strong>Console: </strong> {game.consoles?.map(console => console.name). join(", ")}</p>
    

  </div>
</div>
</div>


        
        
    
    </div>
    </div>
    </>
}