import React from 'react'
import Hero from '../Components/Hero/Hero.jsx'
import Popular from '../Components/Popular/popular.jsx'
import Offers from '../Components/Offers/offers.jsx'
import NewCollections from '../Components/NewCollections/NewCollections.jsx'
import Newsletter from '../Components/NewsLetter/NewsLetter.jsx'
import Footer from '../Components/Footer/Footer.jsx'
import ProductDisplay from '../Components/ProductDisplay/ProductDisplay.jsx'

const Shop = () => {
  return (
    <div>
      <Hero />
      <Popular/>
      <Offers/>
      <NewCollections/>
      <Newsletter/>

    </div>
  )
}

export default Shop
