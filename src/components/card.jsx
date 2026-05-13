import React, { useState } from 'react'
import {Bookmark} from 'lucide-react'
const Card = (props) => {
  const [saved, setSaved] = useState(false)
    const [applied, setApplied] = useState(false)
  return (
    <div>
        <div className="top">
            <img src={props.image_url} alt={props.company}/>
            <button 
          className={`save ${saved ? 'active' : ''}`} 
          onClick={() => setSaved(!saved)}
        >
          {saved ? 'Saved' : 'Save'} 
          <Bookmark size={12} fill={saved ? 'black' : 'none'} />
        </button>
        </div>
        <div className="center">
            <h3>{props.company} </h3>
            <p>{props.days} days ago</p>
            <h2>{props.job_title}</h2>
            <div>
                <h4>{props.job_type} </h4>
                <h4>{props.type_of_job}</h4>
            </div>
            {/* <hr/>  */}
        </div>
        <div className="bottom">
            <div>
            <h3>${props.salary}/hr</h3>
            <p>{props.location}</p>
            </div>
            <button onClick={() => setApplied(!applied)}   // toggle instead of setApplied(true)
className="apply">
      {applied ? 'Applied' : 'Apply now'}
      </button>
        
        </div>
      
    </div>
  )
}

export default Card
