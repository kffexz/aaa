import React from "react";
import "./TimeTccPage.css";
import lucas from "../assets/membros/lucas.png";
import roger from "../assets/membros/roger.png";
import matheus from "../assets/membros/matheus.png";
import julio from "../assets/membros/julio.png";
import jonathan from "../assets/membros/jonathan.png";


const membros = [
    { nome: "Roger  GAYpoldino", papel: "Front-end", foto: roger },
    { nome: "Lucas GOAT Henrique", papel: "Back-end", foto: lucas },
    { nome: "Jonathan CR7 da Silva Allyson", papel: "Back-end", foto: jonathan },
  { nome: "Matheus Levi NOOB Dagel", papel: "Banco de Dados", foto: matheus }, 
  { nome: "Júlio César de roma", papel: "Designer / UX", foto: julio },
];

export default function TimeTccPage() {
  return (
    <div className="time-container">
      <h2>Equipe do TCC</h2>
      <div className="time-grid">
        {membros.map((m, i) => (
          <div key={i} className="membro-card">
            <img src={m.foto} alt={m.nome} />
            <h4>{m.nome}</h4>
            <p>{m.papel}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
