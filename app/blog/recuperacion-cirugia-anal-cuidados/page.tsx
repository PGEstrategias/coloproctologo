import type { Metadata } from "next"
import Link from "next/link"

import BlogPostLayout from "@/components/blog/blog-post-layout"
import { blogPosts } from "@/lib/blog-posts"

const post = blogPosts.find((p) => p.slug === "recuperacion-cirugia-anal-cuidados")!

export const metadata: Metadata = {
  title: "Recuperación después de cirugía anal: cuidados en casa",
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
    q: "¿Cuánto dura el dolor después de la cirugía?",
    a: "Suele ser más intenso los primeros días y disminuir progresivamente durante la primera y segunda semana. Cada procedimiento y cada persona son distintos.",
  },
  {
    q: "¿Es normal sangrar al evacuar después de operarme?",
    a: "Un poco de sangrado o manchado es esperado durante la cicatrización. Si el sangrado es abundante, con coágulos o no se detiene, comunícate con tu médico.",
  },
  {
    q: "¿Cuándo puedo volver a hacer ejercicio?",
    a: "Caminar se recomienda desde el inicio. El ejercicio intenso, el gimnasio y cargar peso suelen posponerse algunas semanas, hasta que tu cirujano lo autorice.",
  },
  {
    q: "¿Cuándo es la cita de revisión?",
    a: "Normalmente en las primeras semanas después de la cirugía. Es importante acudir aunque te sientas bien, para confirmar que la cicatrización va correctamente.",
  },
]

const references = [
  ["American Society of Colon and Rectal Surgeons (ASCRS). Hemorrhoids.", "https://fascrs.org/patients/diseases-and-conditions/a-z/hemorrhoids"],
  ["MedlinePlus en español. Hemorroidectomía.", "https://medlineplus.gov/spanish/ency/article/007474.htm"],
  ["MedlinePlus en español. Baños de asiento.", "https://medlineplus.gov/spanish/ency/patientinstructions/000802.htm"],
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
        ctaTitle="¿Te vas a operar o estás en recuperación? Resolvemos tus dudas en Puebla"
        ctaSubtitle="Acompañamos tu recuperación paso a paso para que sea lo más cómoda posible."
        reviewerNote="Este artículo es informativo y no sustituye una valoración médica. Si tienes síntomas, consulta a un especialista."
        summary={
          <>
            Después de una <strong>cirugía anal</strong> (hemorroides, fisura o fístula) es normal tener molestias los primeros días. Con un buen <strong>control del dolor</strong>, <strong>baños de asiento</strong>, <strong>evacuaciones suaves</strong> y seguimiento médico, la mayoría de las personas regresa a sus actividades habituales en <strong>una a tres semanas</strong>, según el procedimiento.
          </>
        }
      >
        <div>
          <p className={p}>
            Una de las preguntas más comunes antes de operarse es «¿cómo va a ser la recuperación?». Saber qué es normal y qué no te da tranquilidad y te ayuda a recuperarte mejor. Esta guía resume los cuidados más importantes; siempre sigue las indicaciones específicas de tu cirujano.
          </p>
        </div>

        <div>
          <h2 className={h2}>Los primeros días</h2>
          <Bullets
            items={[
              "Molestia o dolor que se controla con los analgésicos indicados.",
              "Un poco de sangrado o manchado, sobre todo al evacuar.",
              "Inflamación en la zona.",
              "Sensación de pesadez o de querer evacuar.",
            ]}
          />
          <p className={`${p} mt-3`}>
            La cirugía actual busca reducir las molestias tanto como sea posible. Lee más en <Link href="/blog/cuanto-duele-cirugia-hemorroides" className={link}>¿Cuánto duele realmente la cirugía de hemorroides?</Link>.
          </p>
        </div>

        <div>
          <h2 className={h2}>Cuidados en casa</h2>
          <div className="space-y-3 mt-4">
            <div className="bg-slate-50 rounded-xl p-4 sm:p-5">
              <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-1.5">Toma tus analgésicos a tiempo</h3>
              <p className="text-gray-700 text-sm leading-relaxed">Es mejor tomarlos según el horario indicado que esperar a que el dolor sea intenso.</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-4 sm:p-5">
              <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-1.5">Baños de asiento</h3>
              <p className="text-gray-700 text-sm leading-relaxed">Agua tibia durante 10 a 15 minutos, varias veces al día y después de evacuar. Relajan el músculo y alivian el dolor.</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-4 sm:p-5">
              <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-1.5">Evacuaciones suaves</h3>
              <p className="text-gray-700 text-sm leading-relaxed">Fibra, mucha agua y el suavizante de heces que te indiquen. No pospongas la primera evacuación por miedo: suele ser más fácil de lo que esperas.</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-4 sm:p-5">
              <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-1.5">Higiene suave</h3>
              <p className="text-gray-700 text-sm leading-relaxed">Limpia con agua o toallitas sin alcohol ni perfume, sin tallar. Seca dando toquecitos.</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-4 sm:p-5">
              <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-1.5">Actividad</h3>
              <p className="text-gray-700 text-sm leading-relaxed">Camina desde el primer día. Evita cargar peso y hacer ejercicio intenso hasta que tu médico lo autorice.</p>
            </div>
          </div>
        </div>

        <div>
          <h2 className={h2}>¿Cuándo regreso a mis actividades?</h2>
          <p className={`${p} mt-3`}>
            Depende del procedimiento y del tipo de trabajo. Muchas personas con trabajo de oficina regresan en una a dos semanas; trabajos con esfuerzo físico pueden requerir más tiempo. La cicatrización completa puede tardar varias semanas, aunque te sientas bien antes.
          </p>
          <p className={`${p} mt-3`}>
            Si te operaron de una fisura o fístula, también te puede interesar <Link href="/blog/fistula-anal-absceso-perianal" className={link}>Fístula anal y absceso perianal</Link> y <Link href="/blog/fisura-anal-sintomas-tratamiento" className={link}>Fisura anal: síntomas y tratamiento</Link>.
          </p>
        </div>

        <div className="bg-red-50 border border-red-200 rounded-xl sm:rounded-2xl p-5 sm:p-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-red-600 text-lg">⚠️</span>
            <p className="font-bold text-red-700 text-base sm:text-lg">Llama a tu médico de inmediato si tienes:</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-2.5">
            {[
              "Fiebre o escalofríos",
              "Dolor que empeora en lugar de mejorar",
              "Sangrado abundante o con coágulos",
              "Dificultad para orinar",
              "No has evacuado en tres días",
              "Secreción con mal olor",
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
