'use client'
import NavBar from "../home/home"
import "../contacto/contacto.css"
import { motion } from "motion/react"
import chat from "../img/chatambar.png"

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

        <h1 className="textCatalogo">Contacto</h1>
        <section className="catalogo-grid">
          <div className="blockCadr">
            <div className="imgText">
            <h3>Que necesitas para cotizar</h3>
            <ul>
              <li>🔹Dinos en que te podemos ayudar</li>
              <li>🔹Cuando es tu evento</li>
              <li>🔹Cual es tu presupuesto</li>
            </ul>
            </div>
            <div className="imgExp">
              <img src={chat.src} className="Eventos"/>
            </div>
          </div>
          <div className="elegir">
          <h3>¿Por qué elegir Ámbar & CO?</h3>
          <ul>
              <li>🔹Mobiliario limpio, desinfectado y en excelente estado.</li>
              <li>🔹Precios justos y paquetes personalizados.</li>
              <li>🔹Atención cercana y respuesta rápida por WhatsApp.</li>
              <li>🔹Cobertura en todo Acapulco y alrededores.</li>

            </ul>
            </div>
        </section>
        </motion.div>
        </>
        );
    }
