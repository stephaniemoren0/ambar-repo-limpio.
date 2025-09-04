'use client'
import NavBar from "../home/home"
import {sillas, loza, plaque, salas, mesas} from "../catalogo/catalogoSillas"
import { Carousel } from 'primereact/carousel';
import "../eventos/events.css"

type Producto = {
  foto: string;
  nombre: string;
};

const templateSilla = (item: Producto) => (
    <>
    <div className="carousel-card">
      <img src={item.foto} alt={item.nombre} style={{ width: '100%', borderRadius: '10px' }} />
      <h4 className="textCard" style={{ textAlign: 'center' }}>{item.nombre}</h4>
    </div>
    </>
  )

    
    export default function EventsPage() {
        return (
        <>
        <NavBar />
        <h1 className="textCatalogo">Catálogo</h1>
        <section className="catalogo-grid">
            <h3 className="textCarousel">Sillas</h3>
            <div>
              <Carousel value={sillas} numVisible={4} numScroll={2}   circular
              autoplayInterval={90000} itemTemplate={templateSilla} />
            </div>
            <h3 className="textCarousel">Mesas</h3>
            <div>
              <Carousel value={mesas} numVisible={4} numScroll={2}   circular
              autoplayInterval={90000} itemTemplate={templateSilla} />
            </div>
            <h3 className="textCarousel">Salas</h3>
            <div>
              <Carousel value={salas} numVisible={4} numScroll={2}   circular
              autoplayInterval={90000} itemTemplate={templateSilla} />
            </div>
            <h3 className="textCarousel">Loza</h3>
            <div>
              <Carousel value={loza} numVisible={4} numScroll={2}   circular
              autoplayInterval={90000} itemTemplate={templateSilla} />
            </div>
            <h3 className="textCarousel">Plaque</h3>
            <div>
              <Carousel value={plaque} numVisible={4} numScroll={2}   circular
              autoplayInterval={90000} itemTemplate={templateSilla} />
            </div>
        </section>
        </>);
    }
