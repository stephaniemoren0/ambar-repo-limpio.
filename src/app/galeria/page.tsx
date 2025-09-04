'use client'
import NavBar from "../home/home"
import "../galeria/gallery.css"
import { motion } from "motion/react"
import GalleryImgur from "./imgur/page";



    
    export default function GalleryPage() {
        return (
        <>
        <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
        <NavBar />

        <h1 className="textCatalogo">galeria</h1>
        <section className="catalogo-grid">
            <GalleryImgur />
        </section>
        </motion.div>
        </>
        );
    }
