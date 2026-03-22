export default function Sidebar({
  categoriaSelecionada,
  setCategoriaSelecionada,
}) {
  const categorias = [
    { id: "todos", nome: "Todos" },
    { id: "pasteis", nome: "Pastéis" },
    { id: "pasteis-doces", nome: "Pastéis Doces" },
    { id: "pasteis-exoticos", nome: "Pastéis Exóticos" },
    { id: "fogasas", nome: "Fogasas" },
  ];

  return (
    <aside className="rounded-3xl bg-white/80 border border-orange-100 shadow-lg p-5">
      <h2 className="text-xl font-bold text-orange-900 mb-4">Categorias</h2>

      <div className="flex xl:flex-col gap-3 overflow-x-auto">
        {categorias.map((categoria) => (
          <button
            key={categoria.id}
            type="button"
            onClick={() => setCategoriaSelecionada(categoria.id)}
            className={`min-w-fit text-left px-4 py-3 rounded-2xl font-semibold transition-all border cursor-pointer ${
              categoriaSelecionada === categoria.id
                ? "bg-orange-500 text-white border-orange-500"
                : "bg-orange-50 text-orange-900 border-orange-100 hover:bg-orange-100"
            }`}
          >
            {categoria.nome}
          </button>
        ))}
      </div>
    </aside>
  );
}
