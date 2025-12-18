import "./empty-state.style.css";

export function EmptyState() {
  return (
    <section className="empty-state">
      <p>Ainda não tem tarefas cadastradas, adicione para começar!</p>
      <img
        src="/empty.png"
        alt="Imagem para avisar que não tem terefas cadastradas"
      />
    </section>
  );
}
