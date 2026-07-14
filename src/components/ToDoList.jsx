import { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router";

function ToDoList() {
  const [task, setTask] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erroCarregamento, setErroCarregamento] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formTitle, setFormTitle] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formPriority, setFormPriority] = useState("Low Priority");

  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem("token")) {
        navigate("/login");
        return;
    }
    carregarTarefas();
  }, []);

  function carregarTarefas() {
    setLoading(true);
    api
        .get("/todo")
        .then((answer) => {
            const comEstadoAberto = answer.data.map((t) => ({...t, open: false}));
            setTask(comEstadoAberto);
            setErroCarregamento("");
        })
        .catch(() => {
            setErroCarregamento("Não foi possível carregar as tarefas");
        })
        .finally(() => setLoading(false));
  }

  function change_description(id) {
    setTask((current) =>
      current.map((task) => (task.id === id ? { ...task, open: !task.open } : task))
    );
  }

  function delete_task(id) {
    api
        .delete(`/delete_todo/${id}`)
        .then(() => {
        setTask((current) => current.filter((t) => t.id !== id));
        })
        .catch(() => {
            alert("Não foi possível excluir a tarefa");
        });
  }

  function open_creation() {
    setEditingId(null);
    setFormTitle("");
    setFormDescription("");
    setFormPriority("Low Priority");
    setShowModal(true);
  }

  function open_editing(task) {
    setEditingId(task.id);
    setFormTitle(task.title);
    setFormDescription(task.description);
    setFormPriority(task.priority);
    setShowModal(true);
  }

  function close_modal() {
    setShowModal(false);
  }

  function save_task(evento) {
    evento.preventDefault();

    if (editingId === null) {
      api
        .post("/create_todo", {
            title: formTitle,
            description: formDescription,
            completed: false, 
            priority: formPriority,
        }) 
        .then((answer) => {
            setTask((current) => [...current, {...answer.data, open: false}]);
            setShowModal(false);
        })
        .catch(() => {
            alert("Não foi possível criar a tarefa");
        });
    } else {
        const currentTask = task.find((t) => t.id === editingId);

        api
            .put(`/update_todo/${editingId}`, {
                id: editingId,
                title: formTitle,
                description: formDescription,
                completed: currentTask.completed,
                priority: formPriority,
                created_at: currentTask.created_at,
            })
            .then((answer) => {
                setTask((current) =>
                    current.map((t) =>
                        t.id === editingId ? { ...answer.data, open: t.open } : t
            )
                    
        );
        setShowModal(false);
            })
            .catch(() => {
                alert("Não foi possível atualizar a tarefa");
            });
    }
  }

  function priority_color(priority) {
    if (priority === "High Priority") return "bg-red-500";
    if (priority === "Medium Priority") return "bg-yellow-400";
    return "bg-green-500";
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FADDE1] to-[#D6E8F5] flex flex-col items-center py-10 px-4">
      <div className="w-full max-w-md">
        <h2 className="text-2xl font-bold text-[#4A4A4A] mb-4">Checklist</h2>

        {loading ? (
          <p className="text-[#4A4A4A]">Carregando...</p>
        ) : erroCarregamento ? (
          <p className="text-red-600">{erroCarregamento}</p>
          ) : task.length === 0 ? (
          <p className="text-[#4A4A4A]">Nenhuma tarefa criada</p>
          ) : (
          <ul className="flex flex-col gap-3">
            {task.map((t) => (
              <li
                key={t.id}
                onClick={() => change_description(t.id)}
                className="bg-white rounded-xl shadow p-4 cursor-pointer"
              >
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className={`w-3 h-3 rounded-full ${priority_color(t.priority)}`}></span>
                        <span className="font-semibold text-[#4A4A4A]">{t.title}</span>
                    </div> 

                  <div className="flex gap-2 ml-3">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        open_editing(t);
                      }}
                      className="w-8 h-8 flex items-center justify-center rounded-full bg-[#D6E8F5] hover:bg-[#90CAF9] transition"
                      title="Editar"
                    >
                      ✎
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        delete_task(t.id);
                      }}
                      className="w-8 h-8 flex items-center justify-center rounded-full bg-[#FADDE1] hover:bg-[#F48FB1] hover:text-white transition"
                      title="Excluir"
                    >
                      ✕
                    </button>
                  </div>
                </div>

                {t.open && (
                  <p className="text-sm text-[#4A4A4A] mt-2">{t.description}</p>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      <button
        onClick={open_creation}
        className="px-8 py-3 rounded-full bg-[#F48FB1] text-white font-semibold hover:bg-[#e87ca0] hover:scale-105 transition mt-10"
      >
        Criar nova tarefa
      </button>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 w-full max-w-sm shadow-lg">
            <h3 className="text-xl font-bold text-[#4A4A4A] mb-4">
              {editingId === null ? "Nova tarefa" : "Editar tarefa"}
            </h3>

            <form onSubmit={save_task}>
              <input
                type="text"
                placeholder="Título"
                required
                value={formTitle}
                onChange={(e) => setFormTitle(e.target.value)}
                className="w-full px-4 py-3 my-2 rounded-xl border border-gray-300 outline-none"
              />
              <textarea
                placeholder="Descrição"
                value={formDescription}
                onChange={(e) => setFormDescription(e.target.value)}
                className="w-full px-4 py-3 my-2 rounded-xl border border-gray-300 outline-none"
                rows={4}
              />
              <select
                value={formPriority}
                onChange={(e) => setFormPriority(e.target.value)}
                className="w-full px-4 py-3 my-2 rounded-xl border border-gray-300 outline-none"
              >
                <option value="Low Priority">Baixa</option>
                <option value="Medium Priority">Média</option>
                <option value="High Priority">Alta</option>
              </select>

              <div className="flex gap-3 mt-4">
                <button
                  type="button"
                  onClick={close_modal}
                  className="flex-1 py-3 rounded-full border border-gray-300 text-[#4A4A4A] font-semibold hover:bg-gray-100 transition"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-full bg-[#F48FB1] text-white font-semibold hover:bg-[#e87ca0] transition"
                >
                  Salvar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default ToDoList;
