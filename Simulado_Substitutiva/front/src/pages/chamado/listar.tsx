import { useEffect, useState } from "react";
import axios from "axios";
import { Chamado } from "../../models/Chamado";
import { API_URL } from "../../api";

function ChamadoListar() {
  const [chamados, setChamados] = useState<Chamado[]>([]);

  useEffect(() => {
    carregarChamados();
  }, []);

  async function carregarChamados() {
    try {
      const resposta = await axios.get<Chamado[]>(`${API_URL}/listar`);
      setChamados(resposta.data);
    } catch (erro) {
      setChamados([]); // a API devolve 404 quando não há chamados
    }
  }

  return (
    <div>
      <h1>Listar Chamados</h1>
      <table border={1}>
        <thead>
          <tr>
            <th>Id</th>
            <th>Descrição</th>
            <th>Status</th>
            <th>Criado em</th>
          </tr>
        </thead>
        <tbody>
          {chamados.map((chamado) => (
            <tr key={chamado.id}>
              <td>{chamado.id}</td>
              <td>{chamado.descricao}</td>
              <td>{chamado.status}</td>
              <td>{new Date(chamado.criadoEm).toLocaleString("pt-BR")}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ChamadoListar;