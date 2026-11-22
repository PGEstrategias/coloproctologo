import type { Metadata } from "next"
import Link from "next/link"

import BlogPostLayout from "@/components/blog/blog-post-layout"
import { blogPosts } from "@/lib/blog-posts"

const post = blogPosts.find((p) => p.slug === "fibra-para-hemorroides-estrenimiento")!

export const metadata: Metadata = {
  title: "Fibra para hemorroides y estreñimiento: guía práctica",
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
    q: "¿Cuánta fibra necesito al día?",
    a: "Como referencia general, alrededor de 25 gramos para mujeres y 30 a 38 gramos para hombres. Tu médico o nutriólogo puede ajustar la meta a tu caso.",
  },
  {
    q: "¿La fibra cura las hemorroides?",
    a: "No las elimina, pero mejora mucho los síntomas y ayuda a prevenir que empeoren o reaparezcan. En hemorroides avanzadas puede necesitarse un tratamiento adicional.",
  },
  {
    q: "¿Es normal tener gases al empezar a comer más fibra?",
    a: "Sí, es frecuente las primeras semanas. Aumentarla poco a poco y tomar suficiente agua reduce esa molestia.",
  },
  {
    q: "¿Los suplementos de fibra son seguros?",
    a: "En general sí, pero conviene preguntarle a tu médico, sobre todo si tomas otros medicamentos o tienes alguna enfermedad intestinal.",
  },
]

const references = [
  ["American Society of Colon and Rectal Surgeons (ASCRS). Constipation.", "https://fascrs.org/patients/diseases-and-conditions/a-z/constipation-expanded-version"],
  ["National Institute of Diabetes and Digestive and Kidney Diseases (NIDDK). Eating, Diet & Nutrition for Constipation.", "https://www.niddk.nih.gov/health-information/digestive-diseases/constipation/eating-diet-nutrition"],
  ["MedlinePlus en español. Fibra en la dieta.", "https://medlineplus.gov/spanish/ency/article/002136.htm"],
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
        ctaTitle="¿El estreñimiento o las hemorroides no mejoran? Agenda en Puebla"
        ctaSubtitle="Si ya cambiaste tu alimentación y sigues con molestias, es momento de una valoración."
        reviewerNote="Este artículo es informativo y no sustituye una valoración médica. Si tienes síntomas, consulta a un especialista."
        summary={
          <>
            La <strong>fibra</strong> hace las heces más suaves y fáciles de evacuar, lo que reduce el pujo, uno de los principales factores detrás de las <strong>hemorroides y las fisuras</strong>. Un adulto necesita alrededor de <strong>25 a 30 gramos al día</strong>, pero la mayoría consume mucho menos. La clave es aumentarla <strong>poco a poco y con suficiente agua</strong>.
          </>
        }
      >
        <div>
          <p className={p}>
            «Come más fibra» es probablemente el consejo más repetido en consulta de coloproctología, y con razón: es uno de los cambios más sencillos y eficaces para cuidar tu colon. Aquí te explicamos cómo hacerlo de forma práctica y sin molestias.
          </p>
        </div>

        <div>
          <h2 className={h2}>¿Por qué ayuda la fibra?</h2>
          <Bullets
            items={[
              "Retiene agua y hace las heces más suaves y voluminosas.",
              "Facilita evacuar sin pujar, lo que reduce la presión sobre las venas del recto.",
              "Ayuda a regular el ritmo intestinal.",
              "Disminuye el riesgo de que las hemorroides sangren o se inflamen.",
            ]}
          />
        </div>

        <div>
          <h2 className={h2}>Dónde encontrarla</h2>
          <div className="space-y-3 mt-4">
            <div className="bg-slate-50 rounded-xl p-4 sm:p-5">
              <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-1.5">Frutas</h3>
              <p className="text-gray-700 text-sm leading-relaxed">Papaya, pera, manzana con cáscara, ciruela, guayaba, kiwi y frutos rojos.</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-4 sm:p-5">
              <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-1.5">Verduras</h3>
              <p className="text-gray-700 text-sm leading-relaxed">Brócoli, zanahoria, nopales, calabaza, espinaca y ejotes.</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-4 sm:p-5">
              <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-1.5">Leguminosas</h3>
              <p className="text-gray-700 text-sm leading-relaxed">Frijoles, lentejas, garbanzos y habas: de las fuentes más ricas en fibra.</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-4 sm:p-5">
              <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-1.5">Cereales integrales y semillas</h3>
              <p className="text-gray-700 text-sm leading-relaxed">Avena, pan y tortilla integrales, salvado, chía y linaza.</p>
            </div>
          </div>
        </div>

        <div>
          <h2 className={h2}>Cómo aumentarla sin molestias</h2>
          <Bullets
            items={[
              "Súbela poco a poco durante dos o tres semanas para evitar gases e inflamación.",
              "Toma suficiente agua: la fibra sin líquidos puede empeorar el estreñimiento.",
              "Reparte la fibra a lo largo del día en lugar de concentrarla en una sola comida.",
              "Si usas un suplemento, como psyllium, pregunta a tu médico la dosis adecuada.",
            ]}
          />
          <h3 className={h3}>Otros hábitos que suman</h3>
          <Bullets
            items={[
              "Ve al baño en cuanto sientas ganas.",
              "No te quedes mucho tiempo sentado en el inodoro ni uses el celular ahí.",
              "Muévete: caminar estimula el intestino.",
            ]}
          />
          <p className={`${p} mt-3`}>
            Si el estreñimiento persiste a pesar de estos cambios, revisa <Link href="/blog/estrenimiento-cronico-causas-tratamiento" className={link}>Estreñimiento crónico: causas y tratamiento</Link>.
          </p>
        </div>

        <div className="bg-red-50 border border-red-200 rounded-xl sm:rounded-2xl p-5 sm:p-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-red-600 text-lg">⚠️</span>
            <p className="font-bold text-red-700 text-base sm:text-lg">La fibra no basta; consulta si tienes:</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-2.5">
            {[
              "Sangrado al evacuar",
              "Dolor intenso al ir al baño",
              "Estreñimiento que no mejora con dieta",
              "Cambios recientes en tus evacuaciones",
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
