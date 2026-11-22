import type { Metadata } from "next"
import Link from "next/link"

import BlogPostLayout from "@/components/blog/blog-post-layout"
import { blogPosts } from "@/lib/blog-posts"

const post = blogPosts.find((p) => p.slug === "cancer-de-colon-sintomas-factores-riesgo")!

export const metadata: Metadata = {
  title: "Cáncer de colon: síntomas, factores de riesgo y detección temprana",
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
    q: "¿Si no tengo síntomas necesito revisarme?",
    a: "Sí. El objetivo del tamizaje es justamente encontrar pólipos o cáncer en etapas tempranas, cuando todavía no dan síntomas y el tratamiento es más sencillo y eficaz.",
  },
  {
    q: "¿A qué edad debo hacerme mi primera colonoscopia?",
    a: "En personas de riesgo promedio se recomienda iniciar el tamizaje a los 45 años. Si tienes un familiar directo con cáncer colorrectal, suele iniciarse antes; tu médico te indicará la edad exacta.",
  },
  {
    q: "¿El cáncer de colon se cura?",
    a: "Cuando se detecta en etapas tempranas, las probabilidades de curación son altas. Por eso la detección oportuna es tan importante.",
  },
  {
    q: "¿Puedo prevenirlo?",
    a: "Puedes reducir el riesgo con una dieta rica en fibra, actividad física, peso saludable, sin tabaco y con alcohol moderado. Lo más eficaz es hacerte el tamizaje a la edad recomendada.",
  },
]

const references = [
  ["Instituto Nacional del Cáncer (NCI). Cáncer colorrectal: versión para pacientes.", "https://www.cancer.gov/espanol/tipos/colorrectal"],
  ["American Cancer Society. Colorectal cancer early detection.", "https://www.cancer.org/cancer/types/colon-rectal-cancer/detection-diagnosis-staging/acs-recommendations.html"],
  ["U.S. Preventive Services Task Force. Colorectal Cancer: Screening (2021).", "https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/colorectal-cancer-screening"],
  ["MedlinePlus en español. Cáncer colorrectal.", "https://medlineplus.gov/spanish/colorectalcancer.html"],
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
        ctaTitle="¿Tienes 45 años o más o algún síntoma? Agenda tu valoración en Puebla"
        ctaSubtitle="Te ayudamos a decidir qué estudio necesitas y cuándo hacerlo, sin alarmismo y con claridad."
        reviewerNote="Este artículo es informativo y no sustituye una valoración médica. Si tienes síntomas, consulta a un especialista."
        summary={
          <>
            El <strong>cáncer colorrectal</strong> es uno de los cánceres más frecuentes, pero también uno de los <strong>más prevenibles</strong>. En etapas tempranas casi nunca da síntomas, por eso se recomienda iniciar el <strong>tamizaje a partir de los 45 años</strong> aunque te sientas bien, y antes si tienes antecedentes familiares. Detectado a tiempo, tiene altas probabilidades de curación.
          </>
        }
      >
        <div>
          <p className={p}>
            Hablar de cáncer asusta, y por eso muchas personas prefieren no pensar en ello. Pero en el caso del colon, informarse es una ventaja enorme: la mayoría de estos cánceres empiezan como pólipos que pueden encontrarse y retirarse antes de que se vuelvan un problema.
          </p>
        </div>

        <div>
          <h2 className={h2}>¿Cómo se forma?</h2>
          <p className={`${p} mt-3`}>
            La mayoría de los cánceres de colon se originan en un pólipo, un crecimiento en la pared del intestino que con los años puede transformarse. Ese proceso suele tardar mucho tiempo, lo que da una oportunidad valiosa para detectarlo. Lee más en <Link href="/blog/polipos-de-colon-que-son" className={link}>Pólipos de colon: qué son y por qué se retiran</Link>.
          </p>
        </div>

        <div>
          <h2 className={h2}>Síntomas que deben revisarse</h2>
          <Bullets
            items={[
              "Sangre en las heces o evacuaciones muy oscuras.",
              "Cambios en el ritmo de las evacuaciones que duran más de algunas semanas: diarrea, estreñimiento o heces más delgadas.",
              "Sensación de no terminar de evacuar.",
              "Dolor o inflamación abdominal persistente.",
              "Cansancio y palidez por anemia sin causa clara.",
              "Pérdida de peso sin explicación.",
            ]}
          />
          <p className={`${p} mt-3`}>
            Estos síntomas también pueden deberse a causas benignas, pero siempre merecen valoración. Te puede interesar <Link href="/blog/cambios-en-las-evacuaciones-cuando-preocuparse" className={link}>Cambios en las evacuaciones: cuándo preocuparse</Link>.
          </p>
        </div>

        <div>
          <h2 className={h2}>Factores de riesgo</h2>
          <div className="space-y-3 mt-4">
            <div className="bg-slate-50 rounded-xl p-4 sm:p-5">
              <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-1.5">Edad</h3>
              <p className="text-gray-700 text-sm leading-relaxed">El riesgo aumenta con los años; por eso el tamizaje se recomienda desde los 45.</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-4 sm:p-5">
              <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-1.5">Antecedentes familiares</h3>
              <p className="text-gray-700 text-sm leading-relaxed">Padres, hermanos o hijos con cáncer colorrectal o pólipos avanzados aumentan el riesgo y adelantan la edad para revisarse.</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-4 sm:p-5">
              <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-1.5">Enfermedad inflamatoria intestinal</h3>
              <p className="text-gray-700 text-sm leading-relaxed">La colitis ulcerosa o la enfermedad de Crohn de larga evolución requieren vigilancia especial.</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-4 sm:p-5">
              <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-1.5">Estilo de vida</h3>
              <p className="text-gray-700 text-sm leading-relaxed">Tabaquismo, alcohol, sobrepeso, poca actividad física y una dieta alta en carnes rojas o procesadas y baja en fibra.</p>
            </div>
          </div>
        </div>

        <div>
          <h2 className={h2}>¿Cómo se detecta a tiempo?</h2>
          <p className={`${p} mt-3`}>
            La <strong>colonoscopia</strong> es el estudio más completo: permite revisar todo el colon y retirar pólipos en el mismo procedimiento. Existen también pruebas de sangre oculta en heces que, si salen alteradas, deben complementarse con colonoscopia. Aquí te explicamos <Link href="/blog/preparacion-colonoscopia-que-esperar" className={link}>cómo prepararte para tu colonoscopia</Link>.
          </p>
          <h3 className={h3}>¿Cada cuánto revisarse?</h3>
          <p className={`${p} mt-3`}>
            En personas de riesgo promedio con una colonoscopia normal, el intervalo suele ser de varios años. Si se encontraron pólipos o tienes antecedentes familiares, el intervalo es más corto. Tu médico te indicará el plan según tus resultados.
          </p>
        </div>

        <div className="bg-red-50 border border-red-200 rounded-xl sm:rounded-2xl p-5 sm:p-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-red-600 text-lg">⚠️</span>
            <p className="font-bold text-red-700 text-base sm:text-lg">Consulta pronto si tienes:</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-2.5">
            {[
              "Sangre en las evacuaciones",
              "Cambios en tus evacuaciones por más de algunas semanas",
              "Anemia o pérdida de peso sin causa clara",
              "45 años o más y nunca te has revisado",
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
