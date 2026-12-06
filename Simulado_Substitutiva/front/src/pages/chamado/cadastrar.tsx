import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { API_URL } from "../../api";

function ChamadoCadastrar() {
  const [descricao, setDescricao] = useState("");
  const navigate = useNavigate();

  async function cadastrar(e: FormEvent) {
    e.preventDefault();
    await axios.post(`${API_URL}/cadastrar`, { descricao });
    navigate("/pages/chamado/listar");
  }

  return (
    <div>
      <h1>Cadastrar Chamado</h1>
      <form onSubmit={cadastrar}>
        <label>Descrição: </label>
        <input
          type="text"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
        />
        <button type="submit">Cadastrar</button>
      </form>
    </div>
  );
}

export default ChamadoCadastrar;