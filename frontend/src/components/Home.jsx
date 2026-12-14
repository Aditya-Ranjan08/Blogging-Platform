import React from 'react'
import Hero from '../Home/Hero';
import Trending from '../Home/Trending';
import Devotional from '../Home/Devotional';
import Creator from '../Home/Creator';

export const Home = () => {
  return (
    <main className="site-home">
      <Hero/>
      <Trending/>
      <Devotional/>
      <Creator/>
    </main>
  )
}


export default Home;
