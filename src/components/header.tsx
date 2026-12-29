"use client"

import Image from "next/image"
import { ArrowUpRight, Menu, X } from "lucide-react"
import { useEffect, useState } from "react"

const navigation = [
  ["inicio", "Início"],
  ["servicos", "Serviços"],
  ["laboratorio", "O laboratório"],
  ["equipamentos", "Equipamentos"],
  ["equipe", "Equipe"],
]

export function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState("inicio")

  useEffect(() => {
    const sections = [...navigation.map(([id]) => id), "contato"].map(
      (id) => document.getElementById(id)!,
    )
    function updateSection() {
      const current = sections.findLast((section) => section.getBoundingClientRect().top <= 110)
      setActive(current?.id ?? "inicio")
    }
    updateSection()
    window.addEventListener("scroll", updateSection, { passive: true })
    return () => window.removeEventListener("scroll", updateSection)
  }, [])

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false)
          document.getElementById("menu-toggle")?.focus()
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
    >
      <div className="wrap header-inner">
        <a href="#inicio" className="brand" onClick={() => setOpen(false)}>
          <Image src="/icon.svg" width={41} height={41} alt="" unoptimized />
          LabSMaC
        </a>
        <button
          id="menu-toggle"
          className="menu-toggle"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" aria-label="Principal" className={open ? "is-open" : ""}>
          {navigation.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <a href="#contato" className="action primary" onClick={() => setOpen(false)}>
          Fale conosco <ArrowUpRight />
        </a>
      </div>
    </header>
  )
}
