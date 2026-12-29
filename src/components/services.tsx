"use client"

import { useState } from "react"
import { ArrowUpRight, Minus, Plus } from "lucide-react"
import { AnalysisRequest } from "@/components/analysis-request"
import { services } from "@/lib/services"

export function Services() {
  const [expanded, setExpanded] = useState(false)

  return (
    <section className="wrap section-pad" id="servicos" aria-labelledby="services-title">
      <div className="section-heading">
        <h2 id="services-title">Análises e ensaios</h2>
        <button
          className="more-services"
          aria-expanded={expanded}
          aria-controls="catalog"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Mostrar menos" : "Ver todos os serviços"}
          {expanded ? <Minus size={18} /> : <Plus size={18} />}
        </button>
      </div>
      <div className="catalog" id="catalog">
        {services.slice(0, expanded ? services.length : 4).map((service) => (
          <AnalysisRequest serviceId={service.id} key={service.id}>
            <button
              className="service-card"
              aria-label={`Solicitar análise: ${service.title}, ${service.acronym}`}
            >
              <svg className="service-icon" viewBox="0 0 64 48" fill="none" aria-hidden="true">
                <use href={`/ensaios.svg#${service.id}`} />
              </svg>
              <ArrowUpRight className="card-arrow" size={22} />
              <span className="acronym">{service.acronym}</span>
              <strong>{service.title}</strong>
              <span className="description">{service.description}</span>
            </button>
          </AnalysisRequest>
        ))}
      </div>
    </section>
  )
}
