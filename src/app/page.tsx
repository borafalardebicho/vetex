import Image from 'next/image';
import Link from 'next/link';
import { Brand } from '@/components/brand';
import { OfferSection } from '@/components/offer';
import { Testimonials } from '@/components/testimonials';

const themes = [
  [
    '01',
    'Raciocínio clínico integrativo',
    'Amplie a investigação e conecte os sinais do paciente ao contexto de sua saúde.',
  ],
  [
    '02',
    'Ferramentas naturais',
    'Conheça possibilidades de cuidado complementar para o dia a dia da clínica.',
  ],
  [
    '03',
    'Nutrição funcional',
    'Explore o papel da alimentação na saúde de cães e gatos.',
  ],
  [
    '04',
    'Alimentos funcionais',
    'Entenda como olhar para os alimentos além dos nutrientes.',
  ],
  [
    '05',
    'Modulação intestinal',
    'Conecte o cuidado com o intestino ao raciocínio clínico.',
  ],
  [
    '06',
    'Aplicação na prática',
    'Aproxime os conceitos da realidade com a discussão de casos clínicos.',
  ],
];

const faqs = [
  [
    'Para quem é a imersão?',
    'Para médicos-veterinários e estudantes de Medicina Veterinária interessados em raciocínio clínico integrativo, nutrição funcional e modulação intestinal. É uma formação voltada ao público profissional, não a tutores.',
  ],
  [
    'Quando e onde acontecem os encontros?',
    'Dias 29 de janeiro de 2027, das 18h30 às 22h, e 30 de janeiro de 2027, das 13h às 17h, no horário de Brasília. Os dois encontros serão online, pelo Google Meet. As orientações serão compartilhadas no grupo de WhatsApp do evento.',
  ],
  [
    'A inscrição inclui as gravações?',
    'O replay é opcional. Você pode adicioná-lo na inscrição por R$180, ou R$130 enquanto o desconto inicial estiver disponível. As gravações ficarão na Kiwify, com um ano de acesso a partir da liberação do seu acesso. Os detalhes serão compartilhados no grupo do evento.',
  ],
  [
    'Posso comprar o replay depois?',
    'Sim. Após a aprovação da inscrição, você poderá adicionar o replay pelo link da sua confirmação. A compra posterior custa R$180, inclusive para quem teve desconto na inscrição.',
  ],
  [
    'Como funciona o desconto inicial?',
    'Enquanto houver menos de 10 compradores distintos com pagamento aprovado, a inscrição custa R$130. O replay comprado junto também custa R$130. Depois, cada um custa R$180. Pix pendente ou expirado não conta como compra aprovada.',
  ],
  [
    'Como funciona o bônus da mentoria?',
    'Os cinco primeiros compradores distintos com pagamento aprovado ganharão uma participação em uma reunião exclusiva da mentoria da Dra. Hanna Bezerra. Comprar o replay não gera uma segunda participação. Os detalhes serão informados pelo grupo de WhatsApp.',
  ],
  [
    'Vou poder tirar dúvidas e receber materiais?',
    'Sim. Você poderá interagir com a Hanna pelo chat durante os encontros e receberá PDFs exclusivos e materiais apresentados nas aulas.',
  ],
  [
    'Como é feito o pagamento?',
    'Você pode pagar por Pix ou cartão de crédito à vista pelo Asaas. Depois da aprovação, o convite para o grupo do evento será enviado por uma mensagem no WhatsApp cadastrado, quando as orientações forem liberadas.',
  ],
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <div className="announcement">
        UM CONVITE PARA AMPLIAR O SEU OLHAR <span aria-hidden="true">✳</span>{' '}
        29 & 30 JAN · 2027
      </div>
      <header className="header wrap">
        <Brand />
        <nav aria-label="Principal">
          <a href="#experiencia">A experiência</a>
          <a href="#programa">O que vamos explorar</a>
          <a href="#hanna">Sua professora</a>
        </nav>
        <Link className="button button-outline header-cta" href="#inscricao">
          Quero participar <span aria-hidden="true">↗</span>
        </Link>
      </header>
      <main id="conteudo">
        <section className="hero wrap">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="live-dot" /> IMERSÃO ONLINE & AO VIVO
            </p>
            <h1>
              O próximo passo
              <br />
              da sua clínica
              <br />
              começa no <em>olhar.</em>
            </h1>
            <p className="hero-description">
              Dois encontros que podem mudar a forma como você enxerga, conduz e
              transforma a vida dos seus pacientes.
            </p>
            <Link className="button button-dark" href="#inscricao">
              Quero viver essa experiência <span aria-hidden="true">↗</span>
            </Link>
            <div className="hero-date">
              <span className="calendar-icon" aria-hidden="true">
                29
                <br />
                <small>JAN</small>
              </span>
              <p>
                <strong>29 e 30 de janeiro de 2027</strong>
                <br />
                Online pelo Google Meet · Horário de Brasília
              </p>
            </div>
          </div>
          <div className="hero-art">
            <div className="portrait-orbit" aria-hidden="true" />
            <span className="art-star" aria-hidden="true">
              ✳
            </span>
            <div className="portrait">
              <Image
                src="/images/hanna-portrait.png"
                alt="Dra. Hanna Bezerra sorrindo e segurando um cachorro"
                width={2383}
                height={1826}
                priority
                sizes="(max-width: 760px) 100vw, 50vw"
              />
            </div>
            <div className="portrait-note">
              <span className="note-line" aria-hidden="true" />
              <span>
                Um olhar integral.
                <br />
                Um cuidado com propósito.
              </span>
            </div>
            <div className="teacher-tag">
              <span className="teacher-monogram" aria-hidden="true">
                hb.
              </span>
              <p>
                <strong>Dra. Hanna Bezerra</strong>
                <br />
                Médica-veterinária & sua professora
              </p>
            </div>
            <span className="art-caption">
              CONEXÃO QUE TRANSFORMA A PRÁTICA
            </span>
          </div>
        </section>

        <div className="topic-band" aria-label="Temas da imersão">
          <span>RACIOCÍNIO CLÍNICO</span>
          <i aria-hidden="true">✳</i>
          <span>NUTRIÇÃO FUNCIONAL</span>
          <i aria-hidden="true">✳</i>
          <span>MODULAÇÃO INTESTINAL</span>
          <i aria-hidden="true">✳</i>
          <span>CUIDADO INTEGRAL</span>
        </div>

        <section className="experience section wrap" id="experiencia">
          <div>
            <p className="eyebrow">A EXPERIÊNCIA VETEX</p>
            <h2>
              Um raciocínio mais <em>humano e refinado</em>
            </h2>
          </div>
          <div className="experience-copy">
            <p className="lead">
              A saúde não se resume à ausência de sintomas. E o cuidado não precisa
              se limitar a silenciá-los.
            </p>
            <p>
              Dois encontros para explorar uma abordagem que vai além do controle
              dos sinais clínicos, conectando diferentes aspectos da saúde e
              ampliando as possibilidades terapêuticas.
            </p>
            <p>
              Um espaço para desenvolver o raciocínio, questionar padrões e
              construir uma prática veterinária mais integrativa e individualizada.
            </p>
          </div>
          <div className="experience-facts">
            <div>
              <strong>02</strong>
              <span>encontros ao vivo</span>
            </div>
            <div>
              <strong>7h30</strong>
              <span>de imersão</span>
            </div>
            <div>
              <strong>06</strong>
              <span>eixos de aprendizado</span>
            </div>
            <div>
              <strong>01</strong>
              <span>novo olhar para sua prática</span>
            </div>
          </div>
        </section>

        <section className="program-section" id="programa">
          <div className="wrap section">
            <div className="section-heading">
              <div>
                <p className="eyebrow">NOSSO PONTO DE PARTIDA</p>
                <h2>
                  O que vamos
                  <br />
                  <em>explorar juntos.</em>
                </h2>
              </div>
              <p>
                Da base do raciocínio à aplicação.
                <br />
                Seis temas que se conectam.
              </p>
            </div>
            <div className="themes">
              {themes.map(([number, title, text]) => (
                <article className="theme" key={number}>
                  <span className="theme-number">{number}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                  <span className="theme-arrow" aria-hidden="true">
                    ↗
                  </span>
                </article>
              ))}
            </div>
            <div className="schedule">
              <p className="eyebrow">
                MARQUE NA AGENDA <span aria-hidden="true">↘</span>
              </p>
              <div>
                <span>SEXTA · 29 JAN</span>
                <strong>18h30 — 22h</strong>
              </div>
              <div>
                <span>SÁBADO · 30 JAN</span>
                <strong>13h — 17h</strong>
              </div>
              <p>
                Janeiro de 2027
                <br />
                Horário de Brasília · Google Meet
              </p>
            </div>
          </div>
        </section>

        <section className="teacher section wrap" id="hanna">
          <div className="teacher-visual">
            <span className="teacher-watermark" aria-hidden="true">
              hanna.
            </span>
            <Image
              src="/images/hanna-portrait.png"
              alt="Hanna Bezerra com um de seus pacientes"
              width={2383}
              height={1826}
              sizes="(max-width: 760px) 90vw, 40vw"
            />
            <span className="visual-label">CUIDAR TAMBÉM É COMPARTILHAR.</span>
          </div>
          <div className="teacher-copy">
            <p className="eyebrow">QUEM VAI GUIAR ESSA EXPERIÊNCIA</p>
            <h2>
              Prazer,
              <br />
              <em>Hanna Bezerra.</em>
            </h2>
            <p className="lead">
              Medicina veterinária com escuta, conexão e um olhar para o todo.
            </p>
            <p>
              Médica-veterinária especializada em nutrologia funcional e
              acupuntura, Hanna dedica sua prática ao cuidado integral e à
              modulação intestinal.
            </p>
            <p>
              Professora do módulo de modulação intestinal na pós-graduação em
              longevidade da EPMVET, encontrou no ensino uma maneira de
              compartilhar esse olhar com outros profissionais.
            </p>
            <div className="signature">
              Hanna Bezerra <span aria-hidden="true">↗</span>
            </div>
          </div>
        </section>

        <Testimonials />

        <section className="bonus wrap" aria-labelledby="bonus-title">
          <div className="bonus-symbol" aria-hidden="true">
            ✳
          </div>
          <div>
            <p className="eyebrow">UM ENCONTRO ALÉM DA IMERSÃO</p>
            <h2 id="bonus-title">
              Os 5 primeiros vão
              <br />
              <em>um pouco mais perto.</em>
            </h2>
            <p>
              Os cinco primeiros compradores com pagamento aprovado participarão
              de uma reunião exclusiva da mentoria da Dra. Hanna Bezerra.
            </p>
            <span className="bonus-fineprint">
              Uma participação por pessoa. Detalhes compartilhados no grupo do
              evento.
            </span>
          </div>
          <span className="bonus-number" aria-hidden="true">
            05
          </span>
        </section>

        <div className="wrap">
          <OfferSection />
        </div>

        <section className="faq section wrap" id="duvidas">
          <div>
            <p className="eyebrow">ANTES DE NOS ENCONTRARMOS</p>
            <h2>
              Vamos tirar
              <br />
              suas <em>dúvidas?</em>
            </h2>
          </div>
          <div className="faq-list">
            {faqs.map(([question, answer], i) => (
              <details key={question}>
                <summary>
                  <span className="faq-index">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {question}
                  <span className="faq-plus" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="closing">
          <p className="eyebrow">VETEX · JANEIRO 2027</p>
          <h2>
            Seu olhar pode ir <em>além.</em>
          </h2>
          <Link className="button button-cream" href="#inscricao">
            Nos vemos na imersão <span aria-hidden="true">↗</span>
          </Link>
        </section>
      </main>
      <footer className="footer wrap">
        <Brand />
        <p>
          Uma experiência com Dra. Hanna Bezerra.
          <br />© 2027 VETEX. Todos os direitos reservados.
        </p>
        <a href="#duvidas">Dúvidas frequentes ↗</a>
      </footer>
    </>
  );
}
