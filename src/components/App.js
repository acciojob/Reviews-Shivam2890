import React, { useState } from 'react'
import data from './data'
import './App.css'

const App = () => {
    const [count, setCount] = useState(0)

    const handleIncrement = () => {
        setCount(prev => (prev + 1) % data.length)
    }

    const handleDecrement = () => {
        setCount(prev => (prev - 1 < 0 ? data.length - 1 : prev - 1))
    }

    const handleRandom = () => {
        const randomNumber = Math.floor(Math.random() * data.length)
        setCount(randomNumber)
    }

    const FilterObeject = data.find((item, index) => count === index)

    return (
        <div className="container">
            <div className="review">
                <h1 id="review-heading">Our Reviews</h1>

                <div key={FilterObeject.id}>
                    <h3 className="author" id={`author-${count}`}>
                        {FilterObeject.name}
                    </h3>

                    <h4 className="job" id={`job-${count}`}>
                        {FilterObeject.job}
                    </h4>

                    <img
                        className="person-img"
                        id={`img-${count}`}
                        src={FilterObeject.image}
                        alt={FilterObeject.name}
                    />

                    <p className="info" id={`info-${count}`}>
                        {FilterObeject.text}
                    </p>
                </div>

                <button className="prev-btn" onClick={handleDecrement}>
                    Back
                </button>

                <button className="next-btn" onClick={handleIncrement}>
                    Next
                </button>

                <button className="random-btn" onClick={handleRandom}>
                    surprise me
                </button>
            </div>
        </div>
    )
}

export default App
