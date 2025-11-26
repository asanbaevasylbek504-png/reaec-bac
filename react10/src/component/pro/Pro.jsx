import React from 'react'
import './pro.css'

function Pro({data}) {
  return (
    <div className='pro'>
    <div className="pro-card">
          <div className="pro-img">
        <img src= {data.avatar} />
      </div>
      <div className="pro-title">
        <h6> {data.name}</h6>
      </div>
    </div>
    </div>
  )
}

export default Pro
