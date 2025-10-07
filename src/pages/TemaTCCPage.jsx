import React from "react";
import "./TemaTCCPage.css";
import logo from "../assets/logo.png";

export default function TemaTCCPage() {
  return (
    <div className="tema-container">
      <img src={logo} alt="Logo do TCC" className="tema-logo" />
      <div className="tema-content">
        <h2>Tema do TCC</h2>
        <p>
        Desenvolvimento de um aplicativo para suporte e atendimento a clientes de academias.
        O projeto tem como objetivo criar uma plataforma moderna e segura, que ofereça treinos personalizados com base nos objetivos físicos do usuário e nos equipamentos disponíveis para ele. A plataforma também contará com funcionalidades como agendamento, edição de treinos e acompanhamento de progresso. </p> <br></br>

        <h3>Objetivos</h3>
        <ul>
          <li>Fornecer lista de treinos para os objetivos do cliente.</li>
          <li>Registrar histórico e progresso físico.</li>
          <li>Inspirar os cuidados com a saúde do corpo.</li>
        </ul><br />

        <h3>Tecnologias que serão utilizadas</h3>
        <p>
          JavaScript, HTML e MySQL
        </p>
      </div>
    </div>
  );
}
