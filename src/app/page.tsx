'use client';
import NavBar from "./home/home";
import BodyHome from "./bodyHome/bodyHome";
import SecctionHome from "./secions/secctionHome";
import BodyFooter from "./footer/footer";
import {  motion } from "framer-motion";


export default function Home() {
  return (
    <>
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <NavBar />
    <BodyHome />
    <SecctionHome />
    <BodyFooter />
    </motion.div>
    
    </>
  );
}
