import React from 'react'

const contact = () => {
  return (
    <>
     <div className="row contact">
      <div className="col-sm-6 ">
        <h1>Contact</h1>
        <p>village-Aligarh,kol,NCR</p>
        <p>tel:6397483342,7011466544 </p> 
        <p> email:muneshk8200@gmail.com</p> <br />
        <p>@ 2015 by personal Life Coach <br /> Powered and secured by we</p>
      </div>
      <div className="col-sm-6 contact-form">
        <form>
          Enter Your Name: <br />
          <input type="text" placeholder='Enter Your Name' /> <br />
          ENter Your Email: <br />
          <input type="email" placeholder='Enter Your Email' /> <br />
          Enter Your Subject: <br />
          <input type="text" placeholder='Enter your course' /><br />
          Message: <br />
          <textarea ></textarea> <br /> 
          <button>Submit</button>
        </form>
      </div>
     </div>
    </>
  )
}

export default contact
