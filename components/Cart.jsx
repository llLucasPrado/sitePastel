export default function Cart({ carrinho, onRemover, total }) {
  return (
    <aside className="rounded-3xl bg-white/90 border border-orange-100 shadow-lg p-6 xl:sticky xl:top-6">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-2xl font-bold text-orange-900">Carrinho</h2>
        <span className="rounded-full bg-orange-100 text-orange-700 px-3 py-1 text-sm font-bold">
          {carrinho.length} item(ns)
        </span>
      </div>

      {carrinho.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-orange-200 bg-orange-50 p-6 text-center">
          <p className="text-gray-500">Seu carrinho está vazio.</p>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="max-h-[420px] overflow-y-auto pr-1 space-y-3">
            {carrinho.map((item, index) => (
              <div
                key={`${item.id}-${index}`}
                className="rounded-2xl border border-orange-100 bg-orange-50 p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-gray-800">{item.nome}</p>
                    <p className="text-sm text-orange-700 font-medium mt-1">
                      R$ {Number(item.preco).toFixed(2)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRemover(index)}
                    className="rounded-xl bg-red-500 hover:bg-red-600 text-white text-sm px-3 py-2 transition-colors cursor-pointer"
                  >
                    Remover
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-orange-100">
            <div className="flex items-center justify-between text-lg font-bold text-orange-900">
              <span>Total</span>
              <span>R$ {Number(total).toFixed(2)}</span>
            </div>

            <button
              type="button"
              className="w-full mt-4 rounded-2xl bg-green-600 hover:bg-green-700 text-white font-semibold py-3 transition-colors cursor-pointer"
            >
              Finalizar pedido
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
