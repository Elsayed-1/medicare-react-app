import React from 'react'
import   { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "../booking/bookingappointment.css"
function BookingAppointment({doctors}) {
  
    
  const [startDate, setStartDate] = useState(new Date());
   

  const slots = doctors.availableSlots[startDate.toLocaleDateString("en-CA")];

  return (
    <div className="container-lg">
        <div className="booking">
             <div className='book-date'>
     <DatePicker  selected={startDate} minDate={new Date()} onChange={(date) => setStartDate(date)} inline /> 
     
      
      
    </div>
    <div className="custoumtime">
     <p className='specifictime'> specific time is:</p> 
     <p className='yourdate'>{startDate.getDate()}-{startDate.getMonth()+1 }-{startDate.getFullYear() }</p>
    </div>
     <div className="head-available">
        <h3>Available time</h3>
      </div>
    <div className="avaliabletime">
     
         {slots?.map((time,index)=>{
            return <button className='btn-available' key={index} >{time}</button>
         })}
         {!slots && <p>No times on this day. Pick another date.</p>}
    </div>
        </div>
       
    </div>
    
  )

}
export default BookingAppointment
