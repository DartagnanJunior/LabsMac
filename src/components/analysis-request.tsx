"use client"

import { useId, useState, type ReactElement } from "react"
import { Mail, X } from "lucide-react"

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { analysisEmail, services } from "@/lib/services"

const NOTES_MAX = 500

function buildMailto(title: string | undefined, notes: string) {
  const subject = `Solicitação de análise: ${title ?? "Preciso de orientação"}`
  const body = [
    "Olá, equipe LabSMaC.",
    title
      ? `Tenho interesse no serviço de ${title}.`
      : "Preciso de ajuda para escolher a análise adequada.",
    notes.trim() && `Material e quantidade: ${notes.trim()}`,
    "Poderiam informar o valor, o prazo e como preparar e enviar a amostra?",
  ]
    .filter(Boolean)
    .join("\r\n\r\n")
  return `mailto:${analysisEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export function AnalysisRequest({
  children,
  serviceId,
}: {
  children: ReactElement
  serviceId?: string
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent
        showCloseButton={false}
        className="request max-h-[92dvh] overflow-y-auto rounded-2xl p-5 shadow-xl sm:max-w-lg sm:p-8"
      >
        <DialogClose
          className="absolute top-3 right-3 rounded-full p-3 hover:bg-black/5"
          aria-label="Fechar"
        >
          <X className="size-4" aria-hidden="true" />
        </DialogClose>

        <DialogHeader className="gap-2 pr-8 text-left">
          <DialogTitle className="text-3xl font-semibold tracking-tight">
            Solicitar análise
          </DialogTitle>
          <DialogDescription className="text-sm leading-6 text-(--copy)">
            Escolha o ensaio para consultar preços e prazos.
          </DialogDescription>
        </DialogHeader>

        <RequestFields initialId={serviceId} />
      </DialogContent>
    </Dialog>
  )
}

function RequestFields({ initialId = "" }: { initialId?: string }) {
  const analysisFieldId = useId()
  const notesFieldId = useId()
  const [selectedId, setSelectedId] = useState(initialId)
  const [notes, setNotes] = useState("")
  const service = services.find(({ id }) => id === selectedId)

  return (
    <>
      <div className="flex min-w-0 flex-col gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor={analysisFieldId} className="text-sm font-bold">
            Análise
          </label>
          <select
            id={analysisFieldId}
            value={selectedId}
            onChange={(event) => setSelectedId(event.target.value)}
            className="h-12 w-full rounded-lg border border-(--line) bg-white px-3"
          >
            <option value="">Preciso de orientação</option>
            {services.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title}
              </option>
            ))}
          </select>
        </div>

        <div
          className="border-l-2 border-primary pl-4 text-sm leading-6 text-(--copy)"
          aria-live="polite"
        >
          {service ? (
            <>
              <p>{service.description}</p>
              <p className="mt-1 font-semibold text-foreground">{service.equipment}</p>
            </>
          ) : (
            <p>Descreva o material e o que você quer medir. A equipe pode indicar o ensaio.</p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor={notesFieldId} className="text-sm font-bold">
            Material e quantidade <span className="font-normal text-(--copy)"> (opcional)</span>
          </label>
          <textarea
            id={notesFieldId}
            value={notes}
            maxLength={NOTES_MAX}
            rows={3}
            onChange={(event) => setNotes(event.target.value)}
            placeholder="Ex.: pó de óxido, cerca de 2 g"
            className="min-h-20 w-full resize-y rounded-lg border border-(--line) bg-white px-3 py-2"
          />
          <p className="text-right text-xs text-(--copy)">
            {notes.length}/{NOTES_MAX}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <a className="action primary" href={buildMailto(service?.title, notes)}>
          <Mail size={18} aria-hidden="true" />
          Abrir e-mail
        </a>
        <p className="text-sm leading-6 text-(--copy)">
          Seu aplicativo de e-mail abrirá um rascunho. Revise e envie para{" "}
          <a
            className="font-semibold text-foreground underline-offset-2 hover:underline"
            href={`mailto:${analysisEmail}`}
          >
            {analysisEmail}
          </a>
          .
        </p>
      </div>
    </>
  )
}
