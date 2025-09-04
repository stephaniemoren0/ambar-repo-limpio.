'use client'
import NavBar from "../home/home"
import "../servicios/servicio.css"
import { motion } from "motion/react"
import alberca from "../img/alberca1.jpg"
import mesa from "../img/mesas.jpeg"
import periquera from "../img/periquera.jpeg"
import decorado from "../img/decorado.jpeg"
import weding from "../img/eddin.png"


    
    export default function galleryPage() {
        return (
        <>
        <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
        <NavBar />

        <h1 className="textCatalogo">Servicios</h1>
        <section className="catalogo-grid">
          <div className="blockCadr">
            <div className="service">
                <img src={alberca.src} alt="Mobiliario" />
                <div className="service-content">
                <h2>Albercadas</h2>
                <p>Domingos de albercadas, solo precio de entrada para el uso de instalaciones.</p>
                </div>
            </div>
            <div className="service">
                <img src={mesa.src} alt="Mobiliario" />
                <div className="service-content">
                <h2>Mesas y sillas</h2>
                <p>Contamos con variedad de estilos y capacidades para bodas, fiestas, reuniones familiares o eventos empresariales.
                </p>
                </div>
            </div>
            <div className="service">
                <img src={periquera.src} alt="Mobiliario" />
                <div className="service-content">
                <h2>Mobiliario lounge y periqueras                </h2>
                <p>Ambientes cómodos y modernos para espacios al aire libre o interiores.
                </p>
                </div>
            </div>
            <div className="service">
                <img src={decorado.src} alt="Mobiliario" />
                <div className="service-content">
                <h2>Accesorios y decoración                </h2>
                <p>Carpas, mantelería, centros de mesa y más para complementar tu evento.
                </p>
                </div>
            </div>
            <div className="service">
                <img src={alberca.src} alt="Mobiliario" />
                <div className="service-content">
                <h2>Entrega y recolección a domicilio</h2>
                <p>Nos encargamos del traslado y montaje. Puntualidad y cuidado garantizados.
                </p>
                </div>
            </div>
            <div className="service">
                <img src={weding.src} alt="Mobiliario" />
                <div className="service-content">
                <h2>Wedding planner</h2>
                <p>Nos encargamos de todo y nos ajustamos a tu presupuesto</p>
                </div>
            </div>
          </div>
        </section>
        </motion.div>
        </>
        );
    }
