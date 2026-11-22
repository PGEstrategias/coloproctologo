import type { Metadata } from "next"
import Link from "next/link"

import BlogPostLayout from "@/components/blog/blog-post-layout"
import { blogPosts } from "@/lib/blog-posts"

const post = blogPosts.find((p) => p.slug === "ligadura-hemorroides-banda-elastica")!

export const metadata: Metadata = {
  title: "Ligadura de hemorroides con banda elástica: procedimiento y recuperación",
  description: post.description,
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  headline: post.title,
  description: post.description,
  datePublished: post.dateISO,
  dateModified: post.dateISO,
  author: {
    "@type": "Physician",
    name: "Dr. José Manuel Fernández Rivero",
    identifier: "Cédula profesional 2914327 / Especialidad 4743089",
    medicalSpecialty: "Coloproctología",
  },
  reviewedBy: {
    "@type": "Physician",
    name: "Dr. José Manuel Fernández Rivero",
  },
  publisher: {
    "@type": "Organization",
    name: "Dr. José Manuel Fernández Rivero - Coloproctólogo",
    address: "Av 23 Pte 4303, Belisario Domínguez, 72180 Puebla, México",
  },
}

const h2 = "text-xl sm:text-2xl font-bold text-gray-900 mb-3"
const h3 = "font-bold text-gray-900 text-base sm:text-lg mt-6 mb-2"
const p = "text-gray-700 leading-relaxed text-sm sm:text-base"
const link = "text-green-700 font-medium underline underline-offset-2 hover:text-green-800"

function Bullets({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="space-y-2 mt-3">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2 text-sm sm:text-base text-gray-700">
          <span className="text-green-600 mt-0.5">•</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

const faqs = [
  {
    q: "¿La ligadura duele?",
    a: "La mayoría de las personas describe presión o sensación de pesadez más que dolor, porque la banda se coloca por encima de la zona con más terminaciones nerviosas. Si aparece dolor intenso, debe revisarse pronto.",
  },
  {
    q: "¿Cuántas sesiones necesito?",
    a: "Depende del número y tamaño de las hemorroides. Algunas personas resuelven con una sesión y otras necesitan dos o tres, separadas por algunas semanas.",
  },
  {
    q: "¿Pueden regresar las hemorroides?",
    a: "Sí, pueden reaparecer con el tiempo, sobre todo si continúan el estreñimiento o el pujo. Mantener una dieta con fibra y buenos hábitos al evacuar reduce mucho ese riesgo.",
  },
  {
    q: "¿Puedo trabajar al día siguiente?",
    a: "En la mayoría de los casos sí. Se recomienda evitar esfuerzos físicos intensos unos días.",
  },
]

const references = [
  ["American Society of Colon and Rectal Surgeons (ASCRS). Hemorrhoids.", "https://fascrs.org/patients/diseases-and-conditions/a-z/hemorrhoids"],
  ["National Health Service (NHS). Piles (haemorrhoids): treatment.", "https://www.nhs.uk/conditions/piles-haemorrhoids/"],
  ["MedlinePlus en español. Hemorroides.", "https://medlineplus.gov/spanish/hemorrhoids.html"],
]

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogPostLayout
        category={post.category}
        title={post.title}
        dateLabel={post.dateLabel}
        readTime={post.readTime}
        ctaTitle="¿Tus hemorroides no mejoran con dieta y cremas? Agenda tu valoración en Puebla"
        ctaSubtitle="Revisamos el grado de tus hemorroides y te decimos si la ligadura es una buena opción para ti."
        reviewerNote="Este artículo es informativo y no sustituye una valoración médica. Si tienes síntomas, consulta a un especialista."
        summary={
          <>
            La <strong>ligadura con banda elástica</strong> es un procedimiento de consultorio para tratar <strong>hemorroides internas</strong> que sangran o salen al evacuar. Se coloca una pequeña liga en la base de la hemorroide para cortarle la circulación; en unos días se seca y se desprende. <strong>No requiere hospitalización</strong> y la mayoría de las personas regresa a sus actividades al día siguiente.
          </>
        }
      >
        <div>
          <p className={p}>
            Muchas personas creen que las hemorroides solo tienen dos caminos: aguantarse o pasar por cirugía. En realidad hay un punto intermedio muy útil para ciertos casos: la ligadura con banda elástica, uno de los tratamientos de consultorio más usados en el mundo para hemorroides internas.
          </p>
        </div>

        <div>
          <h2 className={h2}>¿En qué consiste?</h2>
          <p className={`${p} mt-3`}>
            Con un instrumento especial se sujeta la hemorroide interna y se coloca una banda de hule en su base. Al quedar sin flujo de sangre, el tejido se reduce y en un periodo aproximado de una semana se desprende junto con la banda, normalmente sin que lo notes al evacuar. En su lugar queda una pequeña cicatriz que ayuda a fijar el tejido.
          </p>
          <p className={`${p} mt-3`}>
            Se realiza en el consultorio, sin anestesia general, porque se coloca por encima de la zona sensible del ano. Lo habitual es sentir presión o sensación de querer evacuar durante algunas horas.
          </p>
        </div>

        <div>
          <h2 className={h2}>¿Para quién está indicada?</h2>
          <p className={`${p} mt-3`}>
            Funciona mejor en <strong>hemorroides internas grado I a III</strong> que no mejoraron con fibra, agua y cambios de hábitos. Si quieres entender los grados, revisa <Link href="/blog/grados-de-hemorroides-tratamiento" className={link}>Grados de hemorroides: qué tratamiento necesita cada uno</Link>.
          </p>
          <h3 className={h3}>Cuándo no es la mejor opción</h3>
          <Bullets
            items={[
              "Hemorroides externas o una hemorroide externa trombosada.",
              "Hemorroides grado IV muy voluminosas, donde suele ser mejor la cirugía.",
              "Personas con trastornos de coagulación o que toman anticoagulantes sin poder suspenderlos.",
              "Cuando hay otra causa del sangrado que no se ha estudiado.",
            ]}
          />
        </div>

        <div>
          <h2 className={h2}>¿Cómo es el procedimiento?</h2>
          <div className="space-y-3 mt-4">
            <div className="bg-slate-50 rounded-xl p-4 sm:p-5">
              <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-1.5">1. Valoración</h3>
              <p className="text-gray-700 text-sm leading-relaxed">Se confirma el diagnóstico con una exploración y, si hace falta, estudios para descartar otras causas de sangrado.</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-4 sm:p-5">
              <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-1.5">2. Colocación de la banda</h3>
              <p className="text-gray-700 text-sm leading-relaxed">Dura pocos minutos. Pueden ligarse una o varias hemorroides; a veces se programan en sesiones separadas por algunas semanas.</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-4 sm:p-5">
              <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-1.5">3. Regreso a casa</h3>
              <p className="text-gray-700 text-sm leading-relaxed">Sales caminando el mismo día con indicaciones de dieta, analgésicos sencillos y baños de asiento si los necesitas.</p>
            </div>
          </div>
        </div>

        <div>
          <h2 className={h2}>Recuperación y cuidados</h2>
          <Bullets
            items={[
              "Es normal sentir presión o molestia leve uno o dos días.",
              "Puede haber un poco de sangrado cuando se desprende la banda, entre 5 y 10 días después.",
              "Mantén evacuaciones suaves: fibra, agua y, si se indica, un suavizante de heces.",
              "Evita pujar y estar mucho tiempo sentado en el baño.",
              "Evita cargar objetos pesados durante los primeros días.",
            ]}
          />
          <p className={`${p} mt-3`}>
            Si tienes dudas sobre las molestias de los procedimientos, te puede interesar <Link href="/blog/cuanto-duele-cirugia-hemorroides" className={link}>¿Cuánto duele realmente la cirugía de hemorroides?</Link>.
          </p>
        </div>

        <div className="bg-red-50 border border-red-200 rounded-xl sm:rounded-2xl p-5 sm:p-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-red-600 text-lg">⚠️</span>
            <p className="font-bold text-red-700 text-base sm:text-lg">Busca atención de inmediato si después de la ligadura tienes:</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-2.5">
            {[
              "Dolor intenso que no cede con analgésicos",
              "Fiebre o escalofríos",
              "Dificultad para orinar",
              "Sangrado abundante o con coágulos",
            ].map((item) => (
              <div key={item} className="flex items-start gap-2"><span className="text-red-500">❌</span><p className="text-sm sm:text-base text-gray-700">{item}</p></div>
            ))}
          </div>
        </div>

        <div>
          <h2 className={`${h2} mb-4`}>Preguntas frecuentes</h2>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <div key={faq.q} className="bg-slate-50 rounded-xl p-4 sm:p-5">
                <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-1.5">{faq.q}</h3>
                <p className="text-gray-700 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-lg font-bold text-gray-900 mb-3">Referencias</h2>
          <ol className="list-decimal pl-5 space-y-1.5 text-xs sm:text-sm text-gray-600">
            {references.map(([label, href]) => (
              <li key={href}>
                {label}{" "}
                <a href={href} target="_blank" rel="noopener noreferrer" className={link}>Consultar fuente</a>
              </li>
            ))}
          </ol>
        </div>
      </BlogPostLayout>
    </>
  )
}
