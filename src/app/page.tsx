import Image from "next/image"
import { ArrowDown, ArrowUp, ArrowUpRight, Mail, MapPin } from "lucide-react"
import { Header } from "@/components/header"
import { Microstructures } from "@/components/microstructures"
import { Services } from "@/components/services"
import { AnalysisRequest } from "@/components/analysis-request"
import { contactEmail, services } from "@/lib/services"
import "./home.css"

const team = [
  [
    "Ana Cristina Figueiredo de Melo Costa",
    "Coordenadora",
    "Síntese por combustão e nanomateriais",
  ],
  ["Normanda Lino de Freitas", "Pesquisadora", "Membranas cerâmicas, ferritas e biocombustíveis"],
  ["Aluska do Nascimento Simões Braga", "Pesquisadora", "Síntese química e biocerâmicas"],
  ["Adriano Lima da Silva", "Pesquisador", "Catalisadores cerâmicos para biodiesel"],
  ["Elvia Leal", "Pesquisadora", "Materiais magnéticos híbridos e biomateriais"],
  ["Herbet Bezerra Sales", "Pesquisador", "Fotocatálise e caracterização de materiais"],
]

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="hero" id="inicio">
          <div className="wrap hero-inner">
            <div className="hero-copy">
              <p className="eyebrow">Universidade Federal de Campina Grande</p>
              <h1>
                Síntese e análise
                <br />
                de materiais
                <br />
                <em>cerâmicos</em>
              </h1>
              <p className="intro">
                No LabSMaC, desenvolvemos cerâmicas e compósitos e realizamos ensaios para
                universidades e empresas.
              </p>
              <div className="actions">
                <AnalysisRequest>
                  <button className="action primary">
                    Solicitar análise <ArrowUpRight />
                  </button>
                </AnalysisRequest>
                <a href="#servicos" className="action text-action">
                  Ver serviços <ArrowDown />
                </a>
              </div>
            </div>
            <Microstructures />
          </div>
        </section>

        <Services />

        <section className="laboratory" id="laboratorio">
          <div className="wrap section-pad split">
            <div>
              <p className="eyebrow">O laboratório</p>
              <h2>
                Pesquisa na <em>UFCG</em>
              </h2>
            </div>
            <div className="lab-text">
              <p>
                O Laboratório de Síntese de Materiais Cerâmicos e Caracterização de Materiais faz
                parte da Unidade Acadêmica de Engenharia de Materiais da UFCG.
              </p>
              <p>
                Estudamos como a composição e o processamento alteram as propriedades dos materiais.
                Nossas pesquisas incluem nanopartículas magnéticas, biomateriais para liberação de
                fármacos e catalisadores para a produção de biodiesel.
              </p>
              <p>
                Na planta piloto, usamos a síntese por combustão para produzir até 60 kg de pós
                cerâmicos por mês.
              </p>
            </div>
          </div>
        </section>

        <section className="wrap section-pad" id="equipamentos">
          <h2>Equipamentos</h2>
          <div className="instruments">
            {services.map(
              (service) =>
                service.photo && (
                  <AnalysisRequest serviceId={service.id} key={service.id}>
                    <button className="instrument">
                      <span className="photo">
                        <Image src={service.photo} fill unoptimized alt="" />
                      </span>
                      <strong>
                        {service.equipment}
                        <ArrowUpRight size={21} />
                      </strong>
                      {service.title}
                    </button>
                  </AnalysisRequest>
                ),
            )}
          </div>
        </section>

        <section className="wrap section-pad split" id="equipe">
          <div>
            <h2>Nossa equipe</h2>
          </div>
          <ul>
            {team.map(([name, role, research]) => (
              <li key={name}>
                <h3>{name}</h3>
                <span>{role}</span>
                <p>{research}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer id="contato">
        <div className="wrap">
          <div className="section-pad split">
            <div>
              <p className="eyebrow">Contato</p>
              <h2>
                Fale com o <em>LabSMaC</em>
              </h2>
            </div>
            <div className="contact-links">
              <a href={`mailto:${contactEmail}`}>
                <Mail />
                {contactEmail}
              </a>
              <p>
                <MapPin />
                Universidade Federal de Campina Grande
                <br />
                Campina Grande, Paraíba
              </p>
              <AnalysisRequest>
                <button className="action primary">
                  Solicitar análise <ArrowUpRight />
                </button>
              </AnalysisRequest>
            </div>
          </div>
          <div className="footer-bottom">
            <div className="wordmark">
              <Image src="/logo.svg" width={125} height={125} unoptimized alt="LabSMaC" />
            </div>
            <a href="#inicio">
              Voltar ao início <ArrowUp size={18} />
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}
