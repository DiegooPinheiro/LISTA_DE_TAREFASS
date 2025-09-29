import { useState } from "react";

function Lista() {
  const [tarefa, setTarefa] = useState<string>("");
  const [tarefas, setTarefas] = useState<{ id: number; titulo: string; status: boolean }[]>([]);

  const adicionarTarefa = () => {
    if (tarefa.trim() === "") return;
    const novaTarefa = {
      id: Date.now(),
      titulo: tarefa,
      status: false, 
    };
    setTarefas([...tarefas, novaTarefa]);
    setTarefa("");
  };

  const alternarStatus = (id: number) => {
    setTarefas(
      tarefas.map((t) =>
        t.id === id ? { ...t, status: !t.status } : t
      )
    );
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Lista de Tarefas</h2>

      <input
        type="text"
        placeholder="Digite uma tarefa"
        value={tarefa}
        onChange={(e) => setTarefa(e.target.value)}
      />

      <button onClick={adicionarTarefa}>Adicionar</button>

      {tarefas.length > 0 ? (
        <ul>
          {tarefas.map((t) => (
            <li
              key={t.id}
              onClick={() => alternarStatus(t.id)}
              style={{
                cursor: "pointer",
                color: t.status ? "green" : "red",
                textDecoration: t.status ? "line-through" : "none",
              }}
            >
              {t.titulo}
            </li>
          ))}
        </ul>
      ) : (
        <p>Nenhuma tarefa cadastrada.</p>
      )}
    </div>
  );
}

export default Lista;
