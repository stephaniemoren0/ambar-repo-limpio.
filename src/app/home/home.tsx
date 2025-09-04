'use client';
import "../home/home.css"
import logo from "../img/Playfair_Display-removebg-preview.png"
import { useRouter } from "next/navigation";
import { MouseEvent, KeyboardEvent } from 'react';

export default function NavBar(){
    const router = useRouter();

    const goToSection = (e: MouseEvent<HTMLDivElement> | KeyboardEvent<HTMLDivElement>) => {
        const id = (e.currentTarget as HTMLDivElement).id;
        switch (id){
            case "inicio":
                router.push('/');
                break;
            case "servicio":
                router.push('/servicios');
                break;
            case "galeria":
                router.push('/galeria');
                break;
            case "contacto":
                router.push('/contacto');
                break;
        }
    };

    return(
        <>
        <div className="bodyNav">
        <div
                id="inicio"
                className="subMenu" 
                onClick={goToSection}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                    if (e.key === 'Enter') goToSection(e);
                }}
                >
                <img className="logoBody" src={logo.src} alt="logo"/>
            </div>
            <div className="navMenu">
                <div
                id="inicio"
                className="subMenu" 
                onClick={goToSection}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                    if (e.key === 'Enter') goToSection(e);
                }}
                >
                    <p>Inicio</p>
                </div>
                <div
                id="servicio"
                className="subMenu" 
                onClick={goToSection}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                    if (e.key === 'Enter') goToSection(e);
                }}
                >
                    <p>Servicios</p>
                </div>
                <div
                id="galeria"
                className="subMenu" 
                onClick={goToSection}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                    if (e.key === 'Enter') goToSection(e);
                }}
                >
                    <p>Galeria</p>
                </div>
                <div
                id="contacto"
                className="subMenu" 
                onClick={goToSection}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                    if (e.key === 'Enter') goToSection(e);
                }}
                >
                    <p>Contacto</p>
                </div>
            </div>
        </div>
        </>
    );
}