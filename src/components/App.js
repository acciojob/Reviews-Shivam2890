{/* <p>Now I can render any React component on any DOM node I want using ReactDOM.render</p> */ }
import React, { useState } from 'react'
import data from './data'
import './App.css'

const App = () => {
    const [count, setCount] = useState(0)
    const handleIncrement = () => {

        setCount(prev => (prev + 1) % 4)
    }
    const handleDecrement = () => {
        // setCount(prev => ((prev - 1) === -1) ? (prev = 3) : Math.abs(prev - 1))
        setCount(prev => prev - 1 < 0 ? data.length - 1 : prev - 1)
    }
    const handleRandom = () => {
        const randomNumber = Math.floor(Math.random() * 4)
        setCount(randomNumber)
        console.log(randomNumber)
    }

    const FilterObeject = data.find((item, index) => {
        return (count) === index
    })
    console.log(FilterObeject)
    return (
        <div className='container'>
            <div className="review">
                <h1 id="review-heading">Our Reviews</h1>
                <div key={FilterObeject.id}>
                    <h3 className='author'>{FilterObeject.name}</h3>
                    <h4 className='job'>{FilterObeject.job}</h4>
                    <img className='person-img' src={FilterObeject.image} />
                    <p className='info'>{FilterObeject.text}</p>
                </div>
                <button className='prev-btn'
                    onClick={handleDecrement}>Back</button>
                <button className='next-btn'
                    onClick={handleIncrement}>Next</button>
                <button className='random-btn'
                    onClick={handleRandom}>surprise me</button>
            </div>
        </div>
    )
}

export default App
