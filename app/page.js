"use client";

import { useState } from "react";
import pasteis from "../data/pasteis.json";
import Sidebar from "../components/Sidebar";
import PastelCard from "../components/PastelCard";
import Cart from "../components/Cart";

export default function Home() {
  const [categoriaSelecionada, setCategoriaSelecionada] = useState("todos");
  const [carrinho, setCarrinho] = useState([]);

  const itensFiltrados =
    categoriaSelecionada === "todos"
      ? pasteis
      : pasteis.filter((item) => item.categoria === categoriaSelecionada);

  function adicionarAoCarrinho(item) {
    setCarrinho((prev) => [...prev, item]);
  }

  function removerDoCarrinho(index) {
    setCarrinho((prev) => prev.filter((_, i) => i !== index));
  }

  const total = carrinho.reduce((acc, item) => acc + item.preco, 0);

  return (
    <main className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <header className="mb-8 rounded-3xl bg-white/80 border border-orange-100 shadow-lg p-8">
          <span className="inline-block rounded-full bg-orange-100 text-orange-700 px-4 py-1 text-sm font-semibold mb-3">
            Cardápio Online
          </span>

          <h1 className="text-4xl md:text-5xl font-black text-orange-900">
            Pastelaria do Bairro
          </h1>

          <p className="text-gray-600 mt-3 max-w-2xl">
            Escolha entre sabores tradicionais, doces, exóticos e fogasas.
          </p>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-[260px_1fr_340px] gap-6 items-start">
          <Sidebar
            categoriaSelecionada={categoriaSelecionada}
            setCategoriaSelecionada={setCategoriaSelecionada}
          />

          <section className="rounded-3xl bg-white/80 border border-orange-100 shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-orange-900">Cardápio</h2>
                <p className="text-gray-500 text-sm mt-1">
                  Categoria atual: {categoriaSelecionada}
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 2xl:grid-cols-3 gap-5">
              {itensFiltrados.map((item) => (
                <PastelCard
                  key={item.id}
                  item={item}
                  onAdicionar={adicionarAoCarrinho}
                />
              ))}
            </div>
          </section>

          <Cart
            carrinho={carrinho}
            onRemover={removerDoCarrinho}
            total={total}
          />
        </div>
      </div>
    </main>
  );
}
