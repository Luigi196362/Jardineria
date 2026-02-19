import React from 'react';
import { Link } from 'react-router-dom';
import Tarjeta from '../../components/Tarjeta/Tarjetas';
import Parrafo from '../../components/Parrafo/Parrafo';
import './Home.css'

function Home() {
  return (
    <div >
      <section>

        <div class="banner_container">
          <h1 class="h1_banner" >Jardineria</h1>
          <img class="banner" src='https://cdn.aarp.net/content/dam/aarp/home-and-family/your-home/2019/04/1140-green-thumb-esp.jpg' /></div>


      </section>
      <div style={{ margin: '15px'}}>
        <section class="tarjetas">
          <Tarjeta />
          <Tarjeta />
          <Tarjeta />

        </section>
        <section class="Parrafo" style={{ margin: '15px'}}>
          <Parrafo/>
          <Parrafo/>
          <Parrafo/>
          <Parrafo/>
          <Parrafo/>
          <Parrafo/>
        </section>
      </div>
    </div>
  );
}

export default Home;
