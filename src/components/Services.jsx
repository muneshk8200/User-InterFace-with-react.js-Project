import React from 'react'

const Services = () => {
  return (
    <>
     <div className="row services">
      <h1>HOW I CAN <br />HELP YOU</h1>
      <div className="col-sm-12">
        <div className="row services-cards">
          <div className="col-sm-4 cards">
            <h3>Online Coaching</h3>
            <p>1 hr</p>
            <p>$70</p>
            <button>Book It</button>
          </div>
          <div className="col-sm-4 cards">
            <h3>Couple's Guidence</h3>
            <p>1 hr 30 min</p>
            <p>$120</p>
            <button>Book It</button>
          </div>
          <div className="col-sm-4 cards">
            <h3>self Improvement</h3>
            <p>1 hr</p>
            <p>$90</p>
            <button>Book It</button>
          </div>
        </div>
        <button className='btn'>More Services</button>
      </div>
      </div> 
    </>
  )
}

export default Services
