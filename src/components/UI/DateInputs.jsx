import React from 'react'

const DateInputs = () => {
  return (
    <div>
      <div>
         <label htmlFor="start-date">Start Date:</label>
         <input type="date" id="start-date" name="start-date" />
      </div>
      <div>
         <label htmlFor="end-date">Durée de location:</label>
         <input type="number" id="end-date" name="end-date" />
      </div>
    </div>
  )
}

export default DateInputs