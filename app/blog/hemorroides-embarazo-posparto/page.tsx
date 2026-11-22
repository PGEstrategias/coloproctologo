import type { Metadata } from "next"
import Link from "next/link"

import BlogPostLayout from "@/components/blog/blog-post-layout"
import { blogPosts } from "@/lib/blog-posts"

const post = blogPosts.find((p) => p.slug === "hemorroides-embarazo-posparto")!

export const metadata: Metadata = {
  title: "Hemorroides en el embarazo y posparto: causas y alivio",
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
    q: "¿Las hemorroides del embarazo desaparecen solas?",
    a: "En muchas mujeres disminuyen de forma importante en las semanas posteriores al parto. Si persisten o causan molestias frecuentes, hay tratamientos eficaces.",
  },
  {
    q: "¿Puedo operarme de hemorroides estando embarazada?",
    a: "La cirugía casi nunca se realiza durante el embarazo, salvo en situaciones excepcionales. Lo habitual es controlar los síntomas y valorar el tratamiento definitivo después del posparto.",
  },
  {
    q: "¿Tener hemorroides afecta al bebé o al parto?",
    a: "No afectan al bebé. Tu ginecólogo decidirá la vía de nacimiento por otras razones; las hemorroides por sí solas no suelen cambiar esa decisión.",
  },
  {
    q: "¿Puedo usar cualquier crema para hemorroides?",
    a: "No conviene automedicarse. Algunas contienen esteroides u otros componentes que deben usarse solo por indicación médica durante el embarazo y la lactancia.",
  },
]

const references = [
  ["American College of Obstetricians and Gynecologists (ACOG). Problems of the Digestive System.", "https://www.acog.org/womens-health/faqs/problems-of-the-digestive-system"],
  ["National Health Service (NHS). Piles in pregnancy.", "https://www.nhs.uk/pregnancy/related-conditions/common-symptoms/piles/"],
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
        ctaTitle="¿Hemorroides durante o después del embarazo? Te orientamos en Puebla"
        ctaSubtitle="Valoramos tu caso con delicadeza y te proponemos opciones seguras para esta etapa."
        reviewerNote="Este artículo es informativo y no sustituye una valoración médica. Si tienes síntomas, consulta a un especialista."
        summary={
          <>
            Las <strong>hemorroides son muy frecuentes en el embarazo</strong>, sobre todo en el tercer trimestre, y también <strong>después del parto</strong>. Se deben a la presión del útero, los cambios hormonales y el estreñimiento. En la mayoría de los casos <strong>mejoran con medidas sencillas</strong> y tienden a disminuir en las semanas posteriores al parto.
          </>
        }
      >
        <div>
          <p className={p}>
            Durante el embarazo el cuerpo cambia en muchos sentidos y algunas molestias se platican poco por pena. Las hemorroides son una de ellas, aunque afectan a muchísimas mujeres. Saber por qué aparecen y qué hacer te ayuda a vivir esta etapa con más tranquilidad.
          </p>
        </div>

        <div>
          <h2 className={h2}>¿Por qué aparecen?</h2>
          <Bullets
            items={[
              "El útero en crecimiento aumenta la presión sobre las venas de la pelvis y el recto.",
              "La progesterona relaja las paredes de las venas y hace más lento el tránsito intestinal.",
              "El estreñimiento es común en el embarazo, y los suplementos de hierro pueden empeorarlo.",
              "El esfuerzo del parto vaginal puede inflamar o hacer salir las hemorroides.",
            ]}
          />
        </div>

        <div>
          <h2 className={h2}>Síntomas más comunes</h2>
          <Bullets
            items={[
              "Comezón o ardor en la zona anal.",
              "Sangre roja brillante en el papel o en el inodoro.",
              "Un bulto blando que sale al evacuar.",
              "Molestia al sentarse.",
            ]}
          />
          <p className={`${p} mt-3`}>
            El sangrado siempre debe comentarse con tu médico para descartar otras causas, como una fisura. Te puede interesar <Link href="/blog/sangrado-al-evacuar-causas" className={link}>Sangrado al evacuar: 7 causas posibles</Link>.
          </p>
        </div>

        <div>
          <h2 className={h2}>Qué ayuda a aliviarlas</h2>
          <div className="space-y-3 mt-4">
            <div className="bg-slate-50 rounded-xl p-4 sm:p-5">
              <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-1.5">Evitar el estreñimiento</h3>
              <p className="text-gray-700 text-sm leading-relaxed">Frutas, verduras, cereales integrales y suficiente agua. Si necesitas un suplemento de fibra o un suavizante, pregúntale a tu médico cuál es seguro para ti.</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-4 sm:p-5">
              <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-1.5">Baños de asiento</h3>
              <p className="text-gray-700 text-sm leading-relaxed">Sentarte 10 a 15 minutos en agua tibia, dos o tres veces al día, alivia la inflamación y la comezón.</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-4 sm:p-5">
              <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-1.5">No pujar ni aguantar</h3>
              <p className="text-gray-700 text-sm leading-relaxed">Ve al baño en cuanto sientas ganas y no te quedes mucho tiempo sentada en el inodoro.</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-4 sm:p-5">
              <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-1.5">Moverte y descansar de lado</h3>
              <p className="text-gray-700 text-sm leading-relaxed">Caminar mejora el tránsito intestinal; acostarte de lado reduce la presión sobre las venas del recto.</p>
            </div>
          </div>
          <p className={`${p} mt-3`}>
            Antes de usar cremas, supositorios o medicamentos, consulta con tu ginecólogo o coloproctólogo: no todos están indicados durante el embarazo o la lactancia.
          </p>
        </div>

        <div>
          <h2 className={h2}>¿Y después del parto?</h2>
          <p className={`${p} mt-3`}>
            Es normal que las hemorroides se inflamen en los primeros días posteriores a un parto vaginal. Con evacuaciones suaves, baños de asiento y reposo relativo suelen mejorar en algunas semanas. Si persisten varios meses o causan dolor o sangrado frecuente, conviene una valoración, porque existen tratamientos de consultorio y, en casos seleccionados, cirugía una vez terminado el posparto.
          </p>
        </div>

        <div className="bg-red-50 border border-red-200 rounded-xl sm:rounded-2xl p-5 sm:p-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-red-600 text-lg">⚠️</span>
            <p className="font-bold text-red-700 text-base sm:text-lg">Consulta pronto si tienes:</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-2.5">
            {[
              "Dolor intenso o un bulto duro y morado",
              "Sangrado abundante o que no se detiene",
              "Fiebre",
              "Molestias que no mejoran después de varias semanas del parto",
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
