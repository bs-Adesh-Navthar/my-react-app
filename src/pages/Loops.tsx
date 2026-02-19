import React from 'react'
// Modular CSS
import style from "../CSS/style.module.css"

type MobileModel = {
    name: string
    brand: string
    price: string
    features: string[]
    link: string
}

const mobileModels: MobileModel[] = [
    {
        name: 'Galaxy S24',
        brand: 'Samsung',
        price: '99,999',
        features: ['12GB', '256GB', 'Dual Camera', '5G', 'POLED Display', 'AI', '120x zoom'],
        link: 'https://www.samsung.com/in/smartphones/galaxy-s24-ultra/buy/',
    },
    {
        name: 'iPhone 15',
        brand: 'Apple',
        price: '1,34,999',
        features: ['24MP photos', '48MP rear camera', '18MP front camera', 'Face Unlock', 'Wireless Charging'],
        link: 'https://www.apple.com/in/iphone-17-pro/',
    },
    {
        name: 'Pixel 10',
        brand: 'Google',
        price: '79,999',
        features: ['20x zoom', 'Pure Android', 'Wide angle', 'OLED Display', 'Face Unlock', 'Gemini AI'],
        link: 'https://store.google.com/product/pixel_10',
    },
]
const hadleReadMore = (link: string) => {
    window.open(link, '_blank');
}

const Loops: React.FC = () => {
    return (
        <div className="loops-container">
            {/* Modular CSS */}
            <h1 className={`m-5 ${style.heading}`}>Mobile Models</h1>
            <div className="cards">
                {mobileModels.map((model, idx) => (
                    <article className="card" key={idx}>
                        <div className="card-header">
                            <div>
                                <div className="brand">{model.brand}</div>
                                <div className="name">{model.name}</div>
                            </div>
                            <div className="price">₹{model.price}/-</div>
                        </div>
                        <div className="m-1">Features</div>
                        <div className="features">
                            {model.features.map((feature, fIdx) => (
                                <span className="feature" key={fIdx}>{feature}</span>
                            ))}
                        </div>
                        <hr />
                        <div className='m-3'>
                            <button
                                onClick={() => hadleReadMore(`${model.link}`)}
                                className="read-more-button">Read More</button>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    )
}

export default Loops