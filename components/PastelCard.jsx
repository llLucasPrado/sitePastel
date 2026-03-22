export default function PastelCard({ item, onAdicionar }) {
  return (
    <div className="group rounded-3xl border border-orange-100 bg-white shadow-md hover:shadow-xl transition-all duration-300 p-5 flex flex-col justify-between hover:-translate-y-1">
      <div>
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="text-xl font-bold text-orange-900 leading-tight">
            {item.nome}
          </h3>

          <span className="shrink-0 rounded-full bg-orange-100 text-orange-700 px-3 py-1 text-sm font-bold">
            R$ {Number(item.preco).toFixed(2)}
          </span>
        </div>

        <p className="text-gray-600 text-sm leading-relaxed">
          {item.descricao}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-orange-100">
        <button
          type="button"
          onClick={() => onAdicionar(item)}
          className="w-full rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 transition-colors duration-200 cursor-pointer"
        >
          Adicionar ao carrinho
        </button>
      </div>
    </div>
  );
}
