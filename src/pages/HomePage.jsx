import React from 'react'
import Cars from '../components/Cars'
import DateInputs from '../components/UI/DateInputs'
import Summary from '../components/Summary'

const HomePage = () => {
  return (
    <div>
      <h3>DRIVE/CALC</h3>
      <h2>Calculate Journey</h2>
      <p>Sélectionnez vos paramètres pour un devis instantané.</p>
      <Cars />
      <DateInputs />
      <Summary />
    </div>
  )
}

export default HomePage