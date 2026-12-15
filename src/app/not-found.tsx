import Link from 'next/link';

// VEI-RD-169: 404 com a identidade da Aurum (Header e Footer vêm do layout).
export default function NotFound() {
  return (
    <main className="bg-[#F9F7F2] flex-1 flex items-center justify-center px-6 py-32">
      <div className="max-w-xl text-center">
        <p className="font-inter text-sm font-semibold tracking-[0.2em] uppercase text-[#9a7a1d] mb-4">Erro 404</p>
        <h1 className="font-fraunces font-semibold text-4xl md:text-5xl text-[#5e0f1a] mb-5">Página não encontrada</h1>
        <p className="font-inter text-base text-[#5e0f1a]/70 mb-10">
          O endereço que você acessou não existe ou foi movido. Volte para o início e conheça os pontos da aurum OOH.
        </p>
        <Link
          href="/"
          className="inline-block rounded-full bg-[#5e0f1a] px-8 py-3.5 font-inter text-sm font-semibold text-paper no-underline transition-colors duration-200 hover:bg-[#7a1424]"
        >
          Voltar para o início
        </Link>
      </div>
    </main>
  );
}
