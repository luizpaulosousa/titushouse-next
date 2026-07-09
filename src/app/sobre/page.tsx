import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Sobre o TitusHouse — Hub de Ofertas Amazon",
  description:
    "Saiba como funciona o TitusHouse, hub de ofertas de tecnologia com links afiliados da Amazon. Transparência, preços verificados e curadoria independente.",
}

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[720px] px-4 py-12 lg:px-12">
      <h1 className="mb-8 text-3xl font-bold text-text-primary">
        Sobre o TitusHouse
      </h1>

      <section className="mb-10 space-y-4 leading-relaxed text-text-secondary">
        <p>
          Somos um hub independente que seleciona ofertas de tecnologia com
          desconto real na Amazon. Cada produto é verificado para garantir
          que o preço publicado é o preço que você vai encontrar na loja.
        </p>
        <p>
          Não somos uma loja — não temos carrinho, checkout ou pagamento.
          Nosso papel é conectar você diretamente às melhores ofertas da
          Amazon, com transparência total.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold text-text-primary">
          Como funciona
        </h2>
        <ol className="space-y-4">
          {[
            {
              num: 1,
              text: "Buscamos os produtos com maior desconto na Amazon",
            },
            {
              num: 2,
              text: "Verificamos se o desconto é real — preço publicado = preço na loja",
            },
            {
              num: 3,
              text: "Publicamos aqui com todas as informações: preço, avaliação, especificações",
            },
            {
              num: 4,
              text: "Você compra direto na Amazon com o mesmo preço",
            },
          ].map((step) => (
            <li key={step.num} className="flex items-start gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                {step.num}
              </span>
              <p className="pt-1 text-text-secondary">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold text-text-primary">
          Transparência de afiliado
        </h2>
        <div className="rounded-lg border border-border bg-bg-secondary p-6 leading-relaxed text-text-secondary">
          <p className="mb-3">
            O TitusHouse participa do Programa de Associados da Amazon, um
            programa de afiliados projetado para fornecer um meio para sites
            obterem receita por meio de comissões de publicidade.
          </p>
          <p>
            Nosso conteúdo contém links de afiliado — isso significa que
            podemos receber uma comissão quando você compra por nossos links,
            sem nenhum custo adicional para você. Os preços são os mesmos que
            você encontraria diretamente na Amazon.
          </p>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-text-primary">
          Contato
        </h2>
        <p className="text-text-secondary">
          Dúvidas, sugestões ou problemas? Entre em contato pelo email{" "}
          <a
            href="mailto:titusindica@gmail.com"
            className="font-medium text-primary hover:underline"
          >
            titusindica@gmail.com
          </a>
        </p>
      </section>
    </div>
  )
}
