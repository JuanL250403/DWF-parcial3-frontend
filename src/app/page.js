'use client'
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Home() {
  const [eventos, setEventos] = useState([]);

  const cargarEventos = async () => {
    const event = await fetch("http://localhost:8080/api/events");
    const eventJson = await event.json();
    console.log(eventJson)
    setEventos(eventJson);
  };
  useEffect(() => {
    cargarEventos();
  }, []);

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans ">
      <h1>Prueba</h1>
      <div>
        {eventos.map((evento, index) => (
          <h1 key={index}>{evento.titulo}</h1>
        ))}
      </div>
    </div>
  );
}
