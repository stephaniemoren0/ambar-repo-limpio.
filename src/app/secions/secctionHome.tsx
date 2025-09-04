'use client';
import "../secions/secctionHome.css"
import mesa from "../img/mesa.jpg"
import mobiliario from "../img/mobiliario.jpg"
import { useRouter } from 'next/navigation';
import { motion } from "motion/react"

export default function SecctionHome() {
    const router = useRouter();

    const goToEvents = () => {
      router.push('/eventos'); // Asegúrate de tener una ruta /eventos
    };

    const goToGalery = () => {
        router.push('/galeria'); // Asegúrate de tener una ruta /eventos
    };
    return (
    <>
    <section className="sectionServices">
        <section id="servicios">

        <motion.div className="services"
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 1.5, ease: 'easeOut' }}
    >

        <div
            className="service clickable"
            onClick={goToGalery}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
            if (e.key === 'Enter') goToGalery();
            }}
        >
            <img src={mesa.src} alt="Eventos" />
            <div className="service-content">
            <h2>Eventos Sociales</h2>
            <p>Organización y decoración de bodas, fiestas y celebraciones especiales.</p>
            </div>
        </div>
        <div
            className="service clickable"
            onClick={goToEvents}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
            if (e.key === 'Enter') goToEvents();
            }}
        >
            <img src={mobiliario.src} alt="Mobiliario" />
            <div className="service-content">
            <h2>Renta de mobiliario</h2>
            <p>Alquiler de sillas, mesas, estructuras y elementos decorativos premium.</p>
            </div>
        </div>

    </motion.div>
        </section>
    </section>
    </>
    );
}