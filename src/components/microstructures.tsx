"use client"

import { useState } from "react"
import Image from "next/image"
import { ArrowLeft, ArrowRight } from "lucide-react"

const illustrations = [
  {
    src: "/lamelas.webp",
    title: "Estrutura lamelar",
    alt: "Placas finas sobrepostas em tons de azul",
  },
  {
    src: "/agulhas.webp",
    title: "Cristais aciculares",
    alt: "Cristais azulados em forma de agulhas",
  },
  { src: "/esferas.webp", title: "Partículas esféricas", alt: "Aglomerado de esferas azuis" },
]

export function Microstructures() {
  const [index, setIndex] = useState(0)
  const illustration = illustrations[index]

  function advance(delta: number) {
    setIndex((current) => (current + delta + illustrations.length) % illustrations.length)
  }

  return (
    <figure className="microstructures" aria-label="Ilustrações de microestruturas">
      <div className="specimen">
        {illustrations.map((image, position) => (
          <Image
            key={image.src}
            src={image.src}
            alt={image.alt}
            aria-hidden={position !== index}
            width={1720}
            height={1376}
            unoptimized
            preload={position === 0}
            fetchPriority={position === 0 ? undefined : "low"}
          />
        ))}
      </div>
      <figcaption>
        <div className="figure-title" aria-live="polite" aria-atomic="true">
          <span className="figure-index">Ilustração {String(index + 1).padStart(2, "0")}</span>
          {illustration.title}
        </div>
        <div className="figure-controls">
          <button aria-label="Ilustração anterior" onClick={() => advance(-1)}>
            <ArrowLeft />
          </button>
          <button aria-label="Próxima ilustração" onClick={() => advance(1)}>
            <ArrowRight />
          </button>
        </div>
      </figcaption>
    </figure>
  )
}
