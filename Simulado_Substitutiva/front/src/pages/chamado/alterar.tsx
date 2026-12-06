import { useEffect, useState } from "react";
import axios from "axios";
import { Chamado } from "../../models/Chamado";
import { API_URL } from "../../api";

function ChamadoAlterar() {
  const [chamados, setChamados] = useState<Chamado[]>([]);

  useEffect(() => {
    carregarChamados();
  }, []);

  async function carregarChamados() {
    try {
      const resposta = await axios.get<Chamado[]>(`${API_URL}/listar`);
      setChamados(resposta.data);
    } catch (erro) {
      setChamados([]);
    }
  }

  async function alterarStatus(id: number) {
    await axios.patch(`${API_URL}/alterar/${id}`);
    carregarChamados();
  }

  function textoBotao(status: string) {
    if (status === "Aberto") return "Iniciar atendimento";
    if (status === "Em atendimento") return "Resolver";
    return "";
  }

  return (
    <div>
      <h1>Alterar Status do Chamado</h1>
      <table border={1}>
        <thead>
          <tr>
            <th>Id</th>
            <th>Descrição</th>
            <th>Status</th>
            <th>Ação</th>
          </tr>
        </thead>
        <tbody>
          {chamados.map((chamado) => (
            <tr key={chamado.id}>
              <td>{chamado.id}</td>
              <td>{chamado.descricao}</td>
              <td>{chamado.status}</td>
              <td>
                {chamado.status !== "Resolvido" && (
                  <button onClick={() => alterarStatus(chamado.id)}>
                    {textoBotao(chamado.status)}
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ChamadoAlterar;