import React from "react";
import { Routes, Route, BrowserRouter, Navigate } from "react-router-dom";
import {Inicio} from "../components/pages/Inicio";
import {RegistroUsuario} from "../components/pages/RegistroUsuario";
import {MiPerfil} from "../components/pages/MiPerfil";
import {Page404} from "../components/pages/Page404";
import {Login} from "../components/pages/Login";
import {Resumen} from "../components/pages/Resumen";



export const Rutas = () => {
  return(
    <BrowserRouter>
    <section id='content' className="content">

        <Routes>
            <Route path="/" element={<Inicio/>}> </Route>
            <Route path="inicio" element={<Inicio/>}> </Route>
            <Route path="registrousuario" element={<RegistroUsuario/>}> </Route>
            <Route path="miperfil" element={<MiPerfil/>}> </Route>
            <Route path="*" element={<Page404/>}> </Route>
            <Route path="login" element={<Login/>}> </Route>  
            <Route path="resumen" element={<Resumen/>}> </Route>  

        </Routes>       

    </section>
    </BrowserRouter>

  );
};

export default Rutas;  