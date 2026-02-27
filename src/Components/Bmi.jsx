import React, { useState } from 'react'
import './bmi.css'


export default function Bmi() {

  //making state of our application

  const [wieght, setWieght] = useState(0)
  const [height, setHeight] = useState(0)
  const [bmi, setBmi] = useState('')
  const [message, setMessage] = useState('')
  const [showBmi, setShowBmi] = useState(false)
  const [wieghtError, setWieghtError] = useState(false)
  const [heightError, setHeightError] = useState(false)

  //calc Bmi

  const calcBmi = (e) => {
    e.preventDefault()

    if (!wieght || wieght < 40 || wieght > 140) {
      setWieghtError(true)
      setWieght(0)
    } else if (!height || height < 1.30 || height > 2.2) {
      setHeightError(true)
      setHeight(0)
    }
    else {

      let bmi = (wieght / (height * height))
      setBmi(bmi.toFixed(1))
      console.log(bmi)

      setShowBmi(true)

      if (bmi < 25) {
        setMessage('you are underwieght')
      }
      else if (bmi >= 25 && bmi < 30) {
        setMessage('you are a healthy wieght')
      }
      else {
        setMessage('you are overwieght')
      }
    }
  }

  const wieghtHandler = (e) => {
    setWieght(e.target.value)
    setWieghtError(false)
  }

    const heightHandler = (e) => {
    setHeight(e.target.value)
    setHeightError(false)
  }
  //reload 

  const reload = () => {
    window.location.reload()
  }


  return (
    <div className='bmi'>
      <div
        className='container'>
        <h2>BMI Calculator</h2>
        <form
          onSubmit={calcBmi}
          className='flex flex-col'>
          <div className='calc-wieght-height'>
            <label htmlFor="wiegh-value" >Wieght(kg)</label>
            <input
              id='wieght-value'
              type='number'
              placeholder='Enter Wieght Value'
              value={wieght}
              onChange={(e) => wieghtHandler(e)}
            />
            {wieghtError && (<span className='error'>*please enter your wieght</span>)}
          </div>

          <div className='calc-wieght-height'>
            <label htmlFor='height-value'>Height(m)</label>
            <input
              id='height-value'
              type='number'
              placeholder='Enter Height Value'
              value={height}
              onChange={(e) => heightHandler(e)}
            />
            {heightError && (<span className='error'>*please enter your height</span>)}
          </div>

          <div>
            <button
              className='btn btn-submit'
              type='submit'>
              Submit
            </button>
            <button
              className='btn'
              type='submit'
              onClick={reload}>
              Reload
            </button>
          </div>
          {showBmi && (<div
            className='result'>
            <h3>Your BMI Is : {bmi}</h3>
            <p>{message}</p>
          </div>
          )}
        </form>
      </div>
    </div>
  )
}
