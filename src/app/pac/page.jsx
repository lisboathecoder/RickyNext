"use client";

import { Pagination, Spin, Card } from "antd";
import axios from "axios";
import Image from "next/image";
import { Users } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function page() {
  const [personagens, setPersonagens] = useState([]);
  const [totalDePaginas, setTotalDePaginas] = useState(0);
  const [pagina, setPagina] = useState(1);
  const [carregando, setCarregando] = useState(true);

  const buscarPersonagens = async (numeroDaPagina) => {
    setCarregando(true);
    toast.loading("Carregando personagens...", { id: "personagens" });
    try {
      const { data } = await axios.get(
        `https://rickandmortyapi.com/api/character?page=${numeroDaPagina}`,
      );
      setPersonagens(data.results);
      setTotalDePaginas(data.info.pages);
      setPagina(numeroDaPagina);
      console.log(data.results);
      toast.success("Personagens carregados", { id: "personagens" });
    } catch (error) {
      console.error("Erro de busca e carregamento da API: ", error);
      toast.error("Erro ao carregar personagens.", { id: "personagens" });
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    buscarPersonagens(1);
  }, []);

  return (
    <div className="flex min-h-screen flex-col p-6">
      <header className="mb-6 flex flex-col items-center gap-4 sm:flex-row sm:justify-between sm:pr-10">
        <h1 className="flex items-center gap-2 text-3xl font-bold sm:text-4xl animate-bounce">
          <Users />
          Personagens
        </h1>
        <Pagination
          simple
          current={pagina}
          pageSize={1}
          total={totalDePaginas}
          onChange={buscarPersonagens}
        />
      </header>
      {carregando ? (
        <div className="flex flex-1 items-center justify-center">
          <Spin size="large" />
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-center gap-6">
          {personagens.map((personagem) => (
            <Card key={personagem.id} title={personagem.name} className="w-72 hover:shadow-lg hover:scale-105 transition-transform ">
              <Image
                src={personagem.image}
                alt={personagem.name}
                width={280}
                height={280}
                loading="eager"
                className="rounded-lg h-auto w-full"
              />
              <Card.Meta
              className="p-2.5"
                description={`${personagem.species} - ${personagem.status}`}
              />
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
