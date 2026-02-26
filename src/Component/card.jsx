import React from "react";


export const Card = ({name, status,img}) => {
    return (
    <div className="card" style={{width: "18rem"}}>
  <img src={img} className="card-img-top" alt={name}/>
  <div className="card-body">
    <h5 className="card-title">{name}</h5>
    {/* <p className="card-text">Status: {status}</p> */}
   </div>
</div>
    )
}