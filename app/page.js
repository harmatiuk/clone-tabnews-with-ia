import { Suspense } from "react";
import Confetti from "./Confetti";

const TOTAL_CONTENTS_URL =
  "https://www.tabnews.com.br/api/v1/contents?per_page=1&strategy=new";

async function getTotalContents() {
  try {
    const response = await fetch(TOTAL_CONTENTS_URL, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return null;
    const header = response.headers.get("x-pagination-total-rows");
    if (header === null) return null;
    const total = Number(header);
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

async function TotalContents() {
  const totalContents = await getTotalContents();

  return (
    <p className="stats">
      {totalContents !== null
        ? `${totalContents.toLocaleString("pt-BR")} conteúdos já publicados no TabNews`
        : "Não foi possível carregar o total de conteúdos publicados no TabNews"}
    </p>
  );
}

const statsFallback = (
  <p className="stats" aria-busy="true">
    Carregando total de conteúdos…
  </p>
);

export default function Home() {
  return (
    <main>
      <Confetti />
      <h1>Em construção</h1>
      <p className="lead">
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto.
      </p>
      <Suspense fallback={statsFallback}>
        <TotalContents />
      </Suspense>
      <a
        href="https://www.tabnews.com.br"
        target="_blank"
        rel="noopener noreferrer"
      >
        Acesse o TabNews oficial
      </a>
    </main>
  );
}
