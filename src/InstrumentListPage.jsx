import React, { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import axios from 'axios'

export const ListPage = () => {
    const [hangszerek, setHangszerek] = useState([])
    const [isFetchPending, setFetchPending] = useState(false);

    useEffect(() => {
        setFetchPending(true);
        axios.get('http://localhost:3001/instruments')
        .then(response => {
            setHangszerek(response.data);
            setFetchPending(false);
        })
        .catch(error => {
            console.log(error);
        })
        .finally(() => {
            setFetchPending(false);
        });
    }, []);

    return (
     <div className="p-5 m-auto text-center content bg-ivory">
        {isFetchPending ? (
            <div className="spinner-border"></div>
        ) : (
            <div className="container">
  <h1 className="text-center mb-4">Hangszerek</h1>

  <div className="row">
    {hangszerek.map((item) => (
      <div className="col-md-4 mb-4" key={item.id}>
        <div className="card h-100 text-center">

          <div className="card-body">
            <p className="text-muted mb-1">{item.brand}</p>

            <h5 className="card-title">
              {item.name}
            </h5>

            <p className="text-primary fw-bold">
              {item.price} HUF
            </p>

            <NavLink to={`/single/${item.id}`} className="text-primary">
              Készleten: {item.stock} db
            </NavLink>
          </div>

          <img 
            src={item.imageURL}
            alt={item.name} 
            className="img-fluid p-3"
            style={{ height: "180px", objectFit: "contain" }}
          />

        </div>
      </div>
    ))}
  </div>
</div>
            )}
        </div>
    )
};