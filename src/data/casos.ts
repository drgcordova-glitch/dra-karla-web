export interface CaseImg { src: string; alt: string }
export interface CaseSection {
  h?: string;
  p?: string[];
  list?: string[];
  images?: CaseImg[];
  img?: { src: string; alt: string; caption?: string };
  /** Comparación antes/después de una sola vista, lado a lado, con zoom al tocar. */
  compare?: {
    antesSrc: string; antesAlt: string; antesW: number; antesH: number;
    despuesSrc: string; despuesAlt: string; despuesW: number; despuesH: number;
    /** Etiqueta sobre la foto de "después"; usar solo si el tiempo transcurrido es un dato confirmado. Si no se define, usa "Después". */
    despuesLabel?: string;
  };
}
export interface ClinicalCase {
  slug: string;
  title: string;
  /** Título más corto para la tarjeta del índice de casos; si no se define, usa `title`. */
  cardTitle?: string;
  /** Descripción corta para la tarjeta del índice; si no se define, usa `excerpt`. */
  cardExcerpt?: string;
  /** Subtítulo que aparece bajo el H1, dentro del encabezado del caso. */
  subtitle?: string;
  excerpt: string;
  seoTitle?: string;
  seoDescription?: string;
  category: string;
  diagnosis: string;
  datePublished: string;
  dateModified: string;
  readingMin: number;
  relatedEspecialidad: string;
  /** Pregunta del bloque final que enlaza a la especialidad relacionada; si no se define, usa el texto genérico existente. */
  relatedPrompt?: string;
  /** Slugs de artículos del blog relacionados, para enlazar el caso con contenido educativo afín. */
  relatedArticles?: string[];
  /** Slugs de otros casos clínicos relacionados, para navegar entre casos afines. */
  relatedCasos?: string[];
  lead: string;
  sections: CaseSection[];
  beforeAfter?: {
    antesLabel: string; antesDesc: string; antes: CaseImg[];
    despuesLabel: string; despuesDesc: string; despues: CaseImg[];
  };
  keyMessages: string[];
  consentNote: string;
  /** Texto del botón final del caso; si no se define, no se muestra un botón adicional (queda solo el CTA genérico de cierre de página). */
  ctaLabel?: string;
  /** Bloque de llamado a la acción propio del caso (título + texto + botón de WhatsApp). */
  cta?: { title: string; text: string; buttonLabel: string };
}

export const casos: ClinicalCase[] = [
  {
    slug: "foliculitis-decalvans-cuero-cabelludo",
    title: "Foliculitis Decalvans: el cuero cabelludo que nunca sanó",
    excerpt:
      "Mujer de 50 años con más de 20 años de una alopecia cicatricial activa. El recorrido diagnóstico y el tratamiento que logró estabilizarla.",
    category: "Tricología",
    diagnosis: "Foliculitis Decalvans (alopecia cicatricial primaria neutrofílica)",
    datePublished: "2026-08-03",
    dateModified: "2026-08-03",
    readingMin: 5,
    relatedEspecialidad: "tricologia-y-salud-capilar",
    relatedCasos: ["recuperacion-densidad-capilar", "alopecia-areata-parches-recuperacion-en-dos-meses"],
    lead:
      "Una paciente de 50 años llegó a la consulta tras más de 20 años conviviendo con una enfermedad del cuero cabelludo que nunca cedía: pus, costras, mal olor y pérdida de cabello que no volvía a crecer. Este es el recorrido diagnóstico y el tratamiento que logró frenarla.",
    sections: [
      {
        h: "El caso",
        p: [
          "Mujer de 50 años, con hipertensión controlada y menopausia reciente, consultó por un cuadro de más de 20 años de evolución en el cuero cabelludo: pústulas, costras, mal olor, dolor y ardor intensos, con pérdida de cabello en las zonas afectadas.",
          "Había recibido tratamientos antibióticos en episodios previos, sin lograr nunca una remisión completa. Llegaba con la sensación de que \"el cabello ya no vuelve a crecer\"."
        ]
      },
      {
        h: "Hallazgos clínicos y tricoscopía",
        p: ["Al examen convivían signos de enfermedad activa y de daño ya establecido:"],
        list: [
          "Eritema y pústulas alrededor del folículo",
          "Costras melicéricas y exudado con mal olor",
          "Mechones de varios pelos saliendo de un mismo orificio (politriquia o \"tufted hairs\")",
          "Zonas donde el folículo ya se había perdido: alopecia cicatricial"
        ],
        images: [
          { src: "/casos/fd-antes-1.jpg", alt: "Cuero cabelludo con lesiones activas de foliculitis decalvans" },
          { src: "/casos/fd-antes-2.jpg", alt: "Placa con pústulas y costras en el cuero cabelludo" }
        ]
      },
      {
        h: "Estudios",
        list: [
          "Cultivo del cuero cabelludo positivo para Staphylococcus aureus, con un perfil de resistencia que descartaba el esquema antibiótico de primera línea habitual",
          "Marcadores de inflamación (PCR y VSG) elevados",
          "Estudios inmunológicos negativos, útiles para excluir otras causas"
        ]
      },
      {
        h: "Diagnóstico diferencial",
        p: ["Antes de confirmar, se descartaron cuadros que pueden parecerse entre sí:"],
        list: [
          "Liquen plano pilar",
          "Lupus discoide",
          "Alopecia centrífuga cicatricial central",
          "Celulitis disecante del cuero cabelludo",
          "Acné queloideo de la nuca",
          "Tiña del cuero cabelludo",
          "Dermatitis seborreica severa"
        ]
      },
      {
        h: "Diagnóstico",
        p: [
          "El diagnóstico fue Foliculitis Decalvans, una alopecia cicatricial primaria de tipo neutrofílico. Se apoyó en cuatro pilares: clínica compatible, tricoscopía característica, cultivo positivo para S. aureus y exclusión de los diagnósticos diferenciales."
        ]
      },
      {
        h: "El tratamiento",
        p: ["Se diseñó un abordaje multimodal e individualizado, combinando vía oral, tópica e infiltraciones:"],
        list: [
          "Antibiótico sistémico con acción antiinflamatoria, sostenido por varios meses",
          "Corticoide sistémico en pulsos, en un esquema seguro para su hipertensión",
          "Corticoides tópicos e intralesionales para controlar la inflamación y preservar los folículos que aún quedaban",
          "Tratamiento tópico para reducir la colonización bacteriana y la descamación"
        ]
      },
      {
        h: "El resultado, a los 4 meses",
        p: [
          "A los cuatro meses el cuadro cambió por completo: sin pústulas ni costras, con las placas estabilizadas y solo un eritema residual mínimo. La enfermedad quedó sin actividad inflamatoria."
        ]
      }
    ],
    beforeAfter: {
      antesLabel: "Antes · Enero 2026",
      antesDesc: "Pústulas, costras, eritema intenso y alopecia activa.",
      antes: [
        { src: "/casos/fd-antes-1.jpg", alt: "Cuero cabelludo antes del tratamiento, enero 2026" },
        { src: "/casos/fd-antes-2.jpg", alt: "Lesiones activas antes del tratamiento" }
      ],
      despuesLabel: "Después · Junio 2026",
      despuesDesc: "Sin pústulas ni costras; placas estabilizadas y eritema residual mínimo.",
      despues: [
        { src: "/casos/fd-despues-1.jpg", alt: "Cuero cabelludo después del tratamiento, junio 2026" },
        { src: "/casos/fd-despues-2.jpg", alt: "Placas estabilizadas tras el tratamiento" }
      ]
    },
    keyMessages: [
      "El diagnóstico se construye integrando clínica, tricoscopía y cultivo.",
      "La presencia de S. aureus explica por qué estos cuadros son tan resistentes: requieren tratamientos prolongados.",
      "El mejor resultado viene de un abordaje multimodal: sistémico, tópico e infiltraciones.",
      "La cicatriz es irreversible: el diagnóstico precoz es la única forma real de prevenir la pérdida definitiva de cabello."
    ],
    consentNote:
      "Caso publicado con el consentimiento informado de la paciente. Las imágenes muestran únicamente el cuero cabelludo, sin rasgos que permitan identificarla. La información clínica es educativa y no sustituye una consulta médica ni debe usarse para automedicarse.",
    ctaLabel: "Agenda tu valoración"
  },
  {
    slug: "resultado-natural-toxina-botulinica-hombre",
    title: "Resultado natural con toxina botulínica en paciente masculino",
    excerpt:
      "Paciente masculino tratado con toxina botulínica para suavizar las líneas de expresión de la frente, el entrecejo y el contorno de los ojos, con un resultado natural.",
    seoTitle: "Toxina botulínica en hombres | Caso clínico en Machala",
    seoDescription:
      "Caso clínico de tratamiento con toxina botulínica en paciente masculino, con mejoría natural de las líneas de expresión de la frente, el entrecejo y el contorno de los ojos.",
    category: "Medicina estética",
    diagnosis: "Líneas de expresión dinámicas: frente, entrecejo y contorno de los ojos",
    datePublished: "2026-09-15",
    dateModified: "2026-09-15",
    readingMin: 3,
    relatedEspecialidad: "medicina-estetica",
    relatedPrompt: "¿Te interesa un tratamiento estético con criterio médico?",
    lead:
      "Paciente masculino que consultó porque deseaba suavizar las líneas de expresión del entrecejo, la frente y el contorno de los ojos, manteniendo una apariencia masculina y natural.",
    sections: [
      {
        h: "Evolución de las líneas frontales y del entrecejo",
        img: {
          src: "/casos/botox-frontal-entrecejo.jpg",
          alt: "Antes y después de toxina botulínica en paciente masculino tratado por la Dra. Karla Andrade en Machala.",
          caption: "Antes y después del tratamiento con toxina botulínica. Los resultados pueden variar en cada paciente."
        }
      },
      {
        h: "Evolución del contorno de los ojos",
        img: {
          src: "/casos/botox-perioculares.jpg",
          alt: "Antes y después de toxina botulínica en paciente masculino tratado por la Dra. Karla Andrade en Machala.",
          caption: "Antes y después del tratamiento con toxina botulínica. Los resultados pueden variar en cada paciente."
        }
      },
      {
        h: "El tratamiento",
        p: [
          "Se realizó tratamiento personalizado con toxina botulínica, respetando la anatomía y la expresión facial del paciente. En el control se observó una disminución visible de las arrugas dinámicas, sin perder naturalidad ni expresividad."
        ]
      },
      {
        h: "El resultado",
        p: [
          "El paciente se mostró muy satisfecho con el cambio y manifestó sentirse feliz con el resultado obtenido."
        ]
      }
    ],
    keyMessages: [
      "Un resultado natural no cambia tus rasgos: ayuda a que tu rostro luzca más descansado y armónico."
    ],
    consentNote:
      "Caso publicado con el consentimiento informado y expreso del paciente para el uso médico y publicitario de estas imágenes. La información clínica es educativa y no sustituye una consulta médica.",
    ctaLabel: "Agenda tu valoración"
  },
  {
    slug: "recuperacion-densidad-capilar",
    title: "Recuperación de la densidad capilar",
    cardTitle: "Tratamiento integral para caída del cabello",
    cardExcerpt: "Evolución después de 3 meses",
    subtitle: "Evolución clínica después de 3 meses de tratamiento dermatológico personalizado",
    excerpt:
      "Evolución clínica después de 3 meses de tratamiento dermatológico personalizado para la caída del cabello.",
    seoTitle: "Tratamiento para la caída del cabello en Machala | Dra. Karla Andrade",
    seoDescription:
      "Caso clínico de recuperación de la densidad capilar después de 3 meses de tratamiento dermatológico personalizado en Machala.",
    category: "Tricología",
    diagnosis: "Disminución progresiva de la densidad capilar",
    datePublished: "2026-10-06",
    dateModified: "2026-10-06",
    readingMin: 3,
    relatedEspecialidad: "tricologia-y-salud-capilar",
    relatedPrompt: "¿Quieres estudiar la causa de tu caída de cabello?",
    relatedArticles: [
      "prp-capilar-tratamiento-cientifico-o-moda",
      "mesoterapia-capilar-que-es-y-que-dice-la-evidencia",
      "trasplante-capilar-es-la-unica-solucion",
      "que-tratamiento-capilar-necesito-segun-mi-alopecia"
    ],
    relatedCasos: ["alopecia-androgenetica-prp-mesoterapia-tratamiento-oral", "trasplante-capilar-evolucion-a-5-anos"],
    lead:
      "Paciente con disminución progresiva de la densidad capilar. Después de una valoración dermatológica se indicó un tratamiento combinado y personalizado con plasma rico en plaquetas, mesoterapia capilar y tratamiento oral. A los 3 meses se observa una evolución favorable, con mejor cobertura y densidad capilar.",
    sections: [
      {
        h: "Vista de coronilla",
        compare: {
          antesSrc: "/casos/antes-coronilla.jpg",
          antesAlt: "Antes de tratamiento para caída del cabello realizado por la Dra. Karla Andrade",
          antesW: 800,
          antesH: 900,
          despuesSrc: "/casos/despues-coronilla.jpg",
          despuesAlt: "Después de tratamiento para caída del cabello realizado por la Dra. Karla Andrade",
          despuesW: 800,
          despuesH: 900,
          despuesLabel: "Después de 3 meses"
        }
      },
      {
        h: "Vista de la línea de implantación",
        compare: {
          antesSrc: "/casos/antes-frontal.jpg",
          antesAlt: "Antes de tratamiento para caída del cabello realizado por la Dra. Karla Andrade",
          antesW: 762,
          antesH: 850,
          despuesSrc: "/casos/despues-frontal.jpg",
          despuesAlt: "Después de tratamiento para caída del cabello realizado por la Dra. Karla Andrade",
          despuesW: 730,
          despuesH: 850,
          despuesLabel: "Después de 3 meses"
        }
      },
      {
        h: "Tratamiento realizado",
        list: [
          "Plasma rico en plaquetas (PRP)",
          "Mesoterapia capilar",
          "Tratamiento oral, bajo supervisión médica"
        ]
      }
    ],
    keyMessages: [],
    consentNote:
      "Caso publicado con el consentimiento informado del paciente para el tratamiento documentado y para el uso de estas imágenes con fines médicos y educativos. Cada paciente responde de manera diferente: los resultados pueden variar y el tratamiento debe indicarse después de una valoración dermatológica.",
    cta: {
      title: "¿Notas caída o pérdida de densidad en tu cabello?",
      text: "Una evaluación dermatológica permite identificar la causa y elegir el tratamiento adecuado para cada paciente.",
      buttonLabel: "Agendar valoración capilar"
    }
  },
  {
    slug: "cicatriz-queloide-por-picadura-de-insecto",
    title: "La cicatriz que no dejaba de crecer: queloide por una picadura de insecto",
    cardTitle: "Queloide por picadura de insecto",
    cardExcerpt: "Tratamiento con infiltraciones, en curso",
    subtitle: "Mujer de 30 años, con más de 5 años de evolución",
    excerpt:
      "Mujer de 30 años con una cicatriz gruesa y elevada en el hombro, de más de 5 años de evolución, formada después de una picadura de insecto. Tratamiento con infiltraciones.",
    seoTitle: "Queloide por Picadura de Insecto: Caso Clínico | Dra. Karla Andrade",
    seoDescription:
      "Caso clínico de un queloide (cicatriz gruesa) en el hombro por una picadura de insecto, tratado con infiltraciones por la Dra. Karla Andrade en Machala.",
    category: "Dermatología clínica",
    diagnosis: "Cicatriz queloide postpicadura de insecto",
    datePublished: "2026-10-16",
    dateModified: "2026-10-16",
    readingMin: 4,
    relatedEspecialidad: "dermatologia-clinica",
    relatedPrompt: "¿Tienes una cicatriz que no deja de crecer o te molesta?",
    lead:
      "Una paciente de 30 años llegó a la consulta con una cicatriz gruesa y elevada en el hombro, que llevaba más de 5 años ahí desde una picadura de insecto. En vez de sanar como una cicatriz normal, la piel de esa zona siguió creciendo sobre sí misma. Este es el tratamiento que se le dio y cómo va evolucionando.",
    sections: [
      {
        h: "El caso",
        p: [
          "Mujer de 30 años, sin otras condiciones de piel relevantes, con una lesión en el hombro que apareció después de una picadura de insecto hace más de 5 años. En vez de quedar como una marca plana, la zona fue creciendo: se volvió dura, elevada, de color entre marrón y violáceo, más grande que la picadura original."
        ]
      },
      {
        h: "¿Qué es lo que tenía, en palabras simples?",
        p: [
          "Se llama queloide: es lo que pasa cuando, al cicatrizar una herida (aunque sea pequeña, como la de un insecto), la piel 'se pasa de la raya' y sigue fabricando tejido de más, incluso después de que la herida original ya sanó. Por eso el bulto sigue ahí, e incluso puede seguir creciendo, años después de que pase lo que lo originó.",
          "No es algo que dependa de falta de cuidado ni de haberse rascado: es la forma en que esa piel, en particular, responde al cicatrizar."
        ]
      },
      {
        h: "El tratamiento",
        p: [
          "Se realizaron infiltraciones: inyecciones aplicadas directamente en la cicatriz, en consultorio, en dos sesiones. El objetivo de esta primera etapa era bajar el grosor y el relieve del queloide, no todavía la mancha de color."
        ]
      },
      {
        h: "El resultado hasta ahora",
        p: [
          "Con las dos sesiones, la lesión se aplanó de forma notoria: el bulto duro y elevado que tenía antes ya no está. Lo que queda ahora es la mancha de color (la hiperpigmentación) que dejó la cicatriz, sin el relieve ni el grosor previos."
        ]
      },
      {
        h: "El siguiente paso",
        p: [
          "Aplanar la cicatriz y aclarar la mancha que deja son dos cosas distintas, y se trabajan en etapas separadas. Ahora que el relieve está controlado, el siguiente paso del tratamiento se enfoca en esa mancha residual."
        ]
      }
    ],
    beforeAfter: {
      antesLabel: "Antes",
      antesDesc: "Cicatriz gruesa, dura y elevada, de más de 5 años de evolución.",
      antes: [
        { src: "/casos/queloide-hombro-antes.jpg", alt: "Queloide en el hombro antes del tratamiento con infiltraciones" }
      ],
      despuesLabel: "Después de 2 sesiones de infiltraciones",
      despuesDesc: "La lesión se aplanó; queda la mancha de color, que es el siguiente paso a tratar.",
      despues: [
        { src: "/casos/queloide-hombro-despues.jpg", alt: "Queloide en el hombro después de 2 sesiones de infiltraciones, ya aplanado" }
      ]
    },
    keyMessages: [
      "Un queloide no desaparece solo con el tiempo: tiende a mantenerse o incluso seguir creciendo si no se trata.",
      "Las infiltraciones son un tratamiento médico aplicado en consultorio, no algo que pueda hacerse en casa.",
      "Aplanar el relieve de la cicatriz y aclarar la mancha que deja son dos etapas distintas del tratamiento.",
      "Cuanto antes se empieza a tratar un queloide, más manejable suele ser."
    ],
    consentNote:
      "Caso publicado con el consentimiento informado y expreso de la paciente para el uso médico y publicitario de estas imágenes. Las fotografías muestran únicamente la zona del hombro, sin rasgos que permitan identificarla. El tratamiento sigue en curso: los resultados pueden variar en cada paciente y no sustituyen una consulta médica.",
    ctaLabel: "Agenda tu valoración"
  },
  {
    slug: "carcinoma-basocelular-frontal-cirugia-conjunta",
    title: "Carcinoma basocelular en la frente: diagnóstico, biopsia y cirugía conjunta con cirugía plástica",
    cardTitle: "Carcinoma basocelular en la frente",
    cardExcerpt: "Diagnóstico, biopsia y cirugía con cirugía plástica",
    subtitle: "Hombre de 84 años",
    excerpt:
      "Hombre de 84 años con una lesión en la frente que no cicatrizaba y sangraba con facilidad. La biopsia confirmó un carcinoma basocelular. Diagnóstico, biopsia y cirugía realizados en conjunto con un cirujano plástico.",
    seoTitle: "Carcinoma Basocelular: Caso Clínico en Machala | Dra. Karla Andrade",
    seoDescription:
      "Caso clínico de carcinoma basocelular en la frente: diagnóstico, biopsia y cirugía realizada por la Dra. Karla Andrade junto a un cirujano plástico en Machala.",
    category: "Cáncer de piel",
    diagnosis: "Carcinoma basocelular, variantes nodular e infiltrante",
    datePublished: "2026-10-21",
    dateModified: "2026-10-21",
    readingMin: 5,
    relatedEspecialidad: "cancer-de-piel-y-dermatoscopia",
    relatedPrompt: "¿Tienes una lesión en la piel que no cicatriza o te preocupa?",
    lead:
      "Un hombre de 84 años consultó por una lesión en la frente que llevaba tiempo sin sanar y sangraba con facilidad ante el roce mínimo. La biopsia confirmó un carcinoma basocelular. Este es el recorrido diagnóstico y el tratamiento, realizado en conjunto con un cirujano plástico para asegurar tanto la eliminación completa del tumor como un buen resultado estético.",
    sections: [
      {
        h: "El caso",
        p: [
          "Paciente masculino de 84 años, con una lesión en la región frontal derecha de evolución prolongada. Llamaba la atención que no cicatrizaba como una herida normal y que sangraba con facilidad ante mínimos roces, dos señales que no deben pasarse por alto en una lesión de la piel, especialmente en piel con años de exposición solar acumulada."
        ]
      },
      {
        h: "Hallazgos clínicos",
        p: [
          "Al examen se observó una lesión ulcerada, de bordes poco definidos, en la frente derecha. Este tipo de aspecto —una 'herida' que no termina de cerrar y sangra con facilidad— es una presentación característica del carcinoma basocelular, el tipo de cáncer de piel más frecuente."
        ]
      },
      {
        h: "La biopsia",
        p: [
          "Se realizó una biopsia diagnóstica de la lesión. El resultado confirmó un carcinoma basocelular, con dos variantes presentes en la misma lesión: nodular e infiltrante. La variante infiltrante tiene un patrón de crecimiento con bordes menos definidos que la nodular, lo que exige una planificación quirúrgica más cuidadosa para asegurar que se retire todo el tejido comprometido."
        ]
      },
      {
        h: "El día de la cirugía",
        p: [
          "La cirugía se realizó en conjunto entre la Dra. Karla Andrade —quien hizo el diagnóstico, la biopsia y participó directamente en la cirugía— y un cirujano plástico. Este trabajo conjunto combina dos objetivos: la extirpación completa del tumor, con el margen de seguridad adecuado, y una reconstrucción cuidadosa de la zona, especialmente delicada por su cercanía con la ceja."
        ],
        img: {
          src: "/casos/cbc-frontal-suturas.jpg",
          alt: "Sutura en la frente tras la extirpación quirúrgica del carcinoma basocelular",
          caption: "Resultado inmediato de la cirugía, el mismo día del procedimiento."
        }
      },
      {
        h: "El resultado, un mes después",
        p: [
          "Al mes de la cirugía, la cicatriz se integró bien en las líneas naturales de la frente, con buena preservación de la zona de la ceja. El seguimiento de este tipo de casos continúa en el tiempo, tanto para vigilar la cicatrización como para los controles dermatológicos periódicos que todo paciente con antecedente de cáncer de piel debe mantener."
        ]
      }
    ],
    beforeAfter: {
      antesLabel: "Antes",
      antesDesc: "Lesión ulcerada en la frente derecha, que no cicatrizaba y sangraba con facilidad.",
      antes: [
        { src: "/casos/cbc-frontal-antes.jpg", alt: "Lesión de carcinoma basocelular en la frente antes de la cirugía" }
      ],
      despuesLabel: "Un mes después de la cirugía",
      despuesDesc: "Cicatriz integrada en las líneas naturales de la frente.",
      despues: [
        { src: "/casos/cbc-frontal-final.jpg", alt: "Resultado de la cicatriz un mes después de la cirugía de carcinoma basocelular" }
      ]
    },
    keyMessages: [
      "El carcinoma basocelular es el cáncer de piel más frecuente. Rara vez pone en riesgo la vida, pero si no se trata puede seguir creciendo e invadir el tejido alrededor.",
      "Una lesión en la piel que no cicatriza en varias semanas, sobre todo si sangra con facilidad, debe evaluarse por un dermatólogo.",
      "La variante infiltrante tiene un patrón de crecimiento menos definido que la nodular, por lo que requiere una planificación quirúrgica más cuidadosa.",
      "El trabajo conjunto entre dermatología y cirugía plástica permite retirar el tumor por completo y, al mismo tiempo, cuidar el resultado estético, algo especialmente importante en zonas visibles como el rostro."
    ],
    consentNote:
      "Caso publicado con el consentimiento informado y expreso del paciente para el uso médico y publicitario de estas imágenes. Las fotografías fueron recortadas para mostrar únicamente la zona de la lesión en la frente, sin rasgos del rostro que permitan identificarlo. Los resultados pueden variar en cada paciente y no sustituyen una consulta médica.",
    cta: {
      title: "¿Tienes una lesión en la piel que no cicatriza o sangra con facilidad?",
      text: "Una evaluación dermatológica a tiempo permite diagnosticar a tiempo y elegir el tratamiento adecuado para cada caso.",
      buttonLabel: "Agendar evaluación de la piel"
    }
  },
  {
    slug: "alopecia-areata-parches-recuperacion-en-dos-meses",
    title: "Alopecia areata: recuperación de parches de calvicie en dos meses de tratamiento",
    cardTitle: "Alopecia areata: parches de calvicie",
    cardExcerpt: "Evolución a los 2 meses de tratamiento",
    subtitle: "Hombre de 28 años",
    excerpt:
      "Hombre de 28 años con varios parches de caída de cabello en la zona posterior del cuero cabelludo. Diagnóstico: alopecia areata. A los dos meses de tratamiento ya se observa crecimiento de cabello nuevo, con el tratamiento todavía en curso.",
    seoTitle: "Alopecia Areata: Caso Clínico en Machala | Dra. Karla Andrade",
    seoDescription:
      "Caso clínico de alopecia areata con parches de calvicie, tratada por la Dra. Karla Andrade en Machala. Evolución a los dos meses de tratamiento.",
    category: "Tricología",
    diagnosis: "Alopecia areata",
    datePublished: "2026-10-23",
    dateModified: "2026-10-23",
    readingMin: 4,
    relatedEspecialidad: "tricologia-y-salud-capilar",
    relatedPrompt: "¿Notas parches de calvicie o caída repentina del cabello?",
    relatedCasos: ["caida-de-cabello-en-paciente-joven-evolucion", "foliculitis-decalvans-cuero-cabelludo"],
    lead:
      "Un hombre de 28 años consultó al notar varios parches redondeados de caída de cabello en la zona posterior del cuero cabelludo. El diagnóstico fue alopecia areata. Este es el tratamiento indicado y la evolución observada a los dos meses.",
    sections: [
      {
        h: "El caso",
        p: [
          "Paciente masculino de 28 años, que consultó por la aparición de varios parches de caída de cabello en la zona posterior del cuero cabelludo, de bordes bien definidos y forma redondeada u ovalada, sin otros síntomas asociados como dolor o picazón."
        ]
      },
      {
        h: "¿Qué es la alopecia areata?",
        p: [
          "Es una enfermedad autoinmune: el sistema inmune ataca por error a los folículos pilosos, lo que detiene temporalmente la producción de cabello en las zonas afectadas. A diferencia de las alopecias cicatriciales, aquí el folículo no se destruye de forma permanente, por lo que generalmente conserva la capacidad de volver a producir cabello."
        ]
      },
      {
        h: "El tratamiento",
        p: [
          "Se indicó un tratamiento específico para alopecia areata, con controles periódicos para evaluar la respuesta y ajustar el manejo según la evolución de cada parche."
        ]
      },
      {
        h: "El resultado, a los dos meses",
        p: [
          "A los dos meses de tratamiento ya se observa crecimiento de cabello nuevo en las zonas que antes estaban sin pelo. El tratamiento continúa en curso: la alopecia areata puede requerir varios meses para una recuperación más completa, y el seguimiento sigue siendo importante incluso después de ver una buena respuesta inicial."
        ]
      }
    ],
    beforeAfter: {
      antesLabel: "Antes",
      antesDesc: "Varios parches de caída de cabello en la zona posterior del cuero cabelludo.",
      antes: [
        { src: "/casos/alopecia-areata-antes.jpg", alt: "Parches de alopecia areata en el cuero cabelludo antes del tratamiento" }
      ],
      despuesLabel: "Dos meses después",
      despuesDesc: "Crecimiento de cabello nuevo visible en las zonas afectadas; tratamiento en curso.",
      despues: [
        { src: "/casos/alopecia-areata-despues.jpg", alt: "Crecimiento de cabello nuevo tras dos meses de tratamiento para alopecia areata" }
      ]
    },
    keyMessages: [
      "La alopecia areata es autoinmune, no cicatricial: por eso el folículo generalmente conserva la capacidad de volver a producir cabello.",
      "El tratamiento temprano suele asociarse a mejores resultados.",
      "Puede reaparecer incluso después de una buena respuesta inicial, por lo que el seguimiento continúa siendo importante.",
      "Cada caso evoluciona de forma distinta: los resultados pueden variar entre pacientes."
    ],
    consentNote:
      "Caso publicado con el consentimiento informado y expreso del paciente para el uso médico y publicitario de estas imágenes. Las fotografías muestran únicamente la zona posterior del cuero cabelludo, sin rasgos del rostro que permitan identificarlo. El tratamiento sigue en curso: los resultados pueden variar en cada paciente y no sustituyen una consulta médica.",
    cta: {
      title: "¿Notas parches de calvicie o caída repentina del cabello?",
      text: "Una evaluación temprana permite confirmar el diagnóstico y empezar el tratamiento adecuado a tiempo.",
      buttonLabel: "Agendar evaluación capilar"
    }
  },
  {
    slug: "alopecia-androgenetica-prp-mesoterapia-tratamiento-oral",
    title: "Alopecia androgenética: mejoría de densidad con PRP, mesoterapia y tratamiento oral",
    cardTitle: "Alopecia androgenética masculina",
    cardExcerpt: "Evolución a los 3 meses y medio de tratamiento",
    subtitle: "Hombre de 24 años",
    excerpt:
      "Hombre de 24 años con alopecia androgenética, tratado con una combinación de plasma rico en plaquetas, mesoterapia capilar y tratamiento oral. Mejoría del grosor, la densidad y reducción de las áreas con menos cabello.",
    seoTitle: "Alopecia Androgenética: Caso Clínico en Machala | Dra. Karla Andrade",
    seoDescription:
      "Caso clínico de alopecia androgenética en un paciente joven, tratado por la Dra. Karla Andrade en Machala con PRP, mesoterapia y tratamiento oral.",
    category: "Tricología",
    diagnosis: "Alopecia androgenética",
    datePublished: "2026-10-23",
    dateModified: "2026-10-23",
    readingMin: 4,
    relatedEspecialidad: "tricologia-y-salud-capilar",
    relatedPrompt: "¿Notas menos densidad o entradas que avanzan?",
    relatedCasos: ["alopecia-androgenetica-coronilla-hombre-46-anos", "trasplante-capilar-evolucion-a-5-anos"],
    lead:
      "Un hombre de 24 años consultó por una pérdida progresiva de densidad capilar, con afinamiento notorio en la zona de la coronilla. El diagnóstico fue alopecia androgenética. Este es el tratamiento combinado indicado y la evolución observada en poco más de tres meses.",
    sections: [
      {
        h: "El caso",
        p: [
          "Paciente masculino de 24 años, con pérdida progresiva de densidad capilar, más notoria en la zona de la coronilla, compatible con alopecia androgenética: la causa más frecuente de caída de cabello, de origen hormonal y genético."
        ]
      },
      {
        h: "El tratamiento",
        p: [
          "Se indicó un tratamiento combinado: plasma rico en plaquetas (PRP), mesoterapia capilar y tratamiento oral, bajo supervisión médica. Combinar estos enfoques, en lugar de depender de uno solo, suele asociarse a mejores resultados en casos de alopecia androgenética."
        ]
      },
      {
        h: "El resultado",
        p: [
          "En poco más de tres meses de tratamiento se observa mejoría en el grosor y la densidad del cabello, con una reducción visible de las áreas donde antes se notaba más el cuero cabelludo. La alopecia androgenética es una condición progresiva y crónica: sostener el tratamiento en el tiempo es lo que permite mantener y seguir mejorando estos resultados."
        ]
      }
    ],
    beforeAfter: {
      antesLabel: "Antes",
      antesDesc: "Menor densidad capilar, con afinamiento notorio en la zona de la coronilla.",
      antes: [
        { src: "/casos/prp-androgenetica-antes.jpg", alt: "Alopecia androgenética en la coronilla antes del tratamiento" }
      ],
      despuesLabel: "Poco más de 3 meses después",
      despuesDesc: "Mejoría de grosor y densidad capilar, con menos área de cuero cabelludo visible.",
      despues: [
        { src: "/casos/prp-androgenetica-despues.jpg", alt: "Mejoría de la densidad capilar tras el tratamiento combinado para alopecia androgenética" }
      ]
    },
    keyMessages: [
      "La alopecia androgenética es la causa más frecuente de caída de cabello, de origen hormonal y genético.",
      "Combinar PRP, mesoterapia y tratamiento oral suele dar mejores resultados que depender de un solo enfoque.",
      "Es una condición progresiva y crónica: sostener el tratamiento en el tiempo es lo que permite mantener los resultados.",
      "Cada caso evoluciona de forma distinta: los resultados pueden variar entre pacientes."
    ],
    consentNote:
      "Caso publicado con el consentimiento informado y expreso del paciente para el uso médico y publicitario de estas imágenes. Las fotografías muestran únicamente la parte superior del cuero cabelludo, sin rasgos del rostro que permitan identificarlo. Los resultados pueden variar en cada paciente y no sustituyen una consulta médica.",
    cta: {
      title: "¿Notas menos densidad o entradas que avanzan?",
      text: "Una evaluación dermatológica permite confirmar el diagnóstico y diseñar un tratamiento combinado adecuado para cada caso.",
      buttonLabel: "Agendar evaluación capilar"
    }
  },
  {
    slug: "acne-en-adolescente-evolucion-con-tratamiento",
    title: "Acné en un adolescente: evolución con diagnóstico y tratamiento adecuados",
    cardTitle: "Acné en adolescente",
    cardExcerpt: "Evolución del rostro con un diagnóstico y tratamiento adecuados",
    subtitle: "Paciente de 16 años",
    excerpt:
      "Paciente de 16 años con acné facial activo. La evolución del rostro después de un diagnóstico correcto y un tratamiento dermatológico adecuado.",
    seoTitle: "Acné en Adolescentes: Caso Clínico en Machala | Dra. Karla Andrade",
    seoDescription:
      "Caso clínico de acné en un paciente adolescente, con evolución favorable del rostro gracias a un diagnóstico y tratamiento dermatológico adecuados.",
    category: "Dermatología clínica",
    diagnosis: "Acné",
    datePublished: "2026-10-26",
    dateModified: "2026-10-26",
    readingMin: 3,
    relatedEspecialidad: "dermatologia-pediatrica",
    relatedPrompt: "¿Tu hijo o hija tiene acné y no sabes cómo ayudarlo?",
    lead:
      "Paciente de 16 años que consultó por acné activo en el rostro, con lesiones inflamatorias visibles. Este es el antes y el después, una vez que el cuadro se abordó con el diagnóstico y el tratamiento adecuados.",
    sections: [
      {
        h: "El caso",
        p: [
          "Paciente masculino de 16 años, que consultó por acné en el rostro, con lesiones inflamatorias y puntos negros, principalmente en las mejillas."
        ]
      },
      {
        h: "El resultado",
        img: {
          src: "/casos/acne-adolescente-evolucion.jpg",
          alt: "Antes y después del acné en un paciente adolescente tratado por la Dra. Karla Andrade en Machala.",
          caption: "Antes y después. Los resultados pueden variar en cada paciente."
        }
      },
      {
        h: "La evolución",
        p: [
          "Con el diagnóstico correcto y un tratamiento dermatológico adecuado a su tipo de piel y de acné, el rostro mostró una mejoría notoria: menos lesiones inflamatorias y una piel visiblemente más sana y pareja."
        ]
      }
    ],
    keyMessages: [
      "El acné en la adolescencia tiene tratamiento: no hay que esperar a que \"se le pase con la edad\".",
      "Un diagnóstico correcto, adaptado a cada tipo de piel, es la base de un buen resultado.",
      "Cuanto antes se trata el acné, menor es el riesgo de que deje cicatrices o manchas."
    ],
    consentNote:
      "Caso publicado con el consentimiento informado del padre, madre o representante legal del paciente, menor de edad, para el uso médico y publicitario de estas imágenes. Los resultados pueden variar en cada paciente y no sustituyen una consulta médica.",
    ctaLabel: "Agenda tu valoración"
  },
  {
    slug: "pilomatricoma-cirugia-dermatologica",
    title: "El bulto duro que parecía un tumor: cirugía de un pilomatricoma",
    cardTitle: "Pilomatricoma: cirugía dermatológica",
    cardExcerpt: "Extirpación completa de un tumor benigno con aspecto alarmante",
    subtitle: "Mujer de 23 años",
    excerpt:
      "Mujer de 23 años con un bulto duro bajo la piel, de aspecto llamativo. El diagnóstico fue pilomatricoma, un tumor benigno del folículo piloso, extirpado mediante cirugía dermatológica.",
    seoTitle: "Pilomatricoma: Caso Clínico en Machala | Dra. Karla Andrade",
    seoDescription:
      "Caso clínico de pilomatricoma, un tumor benigno de la piel con aspecto llamativo, extirpado mediante cirugía dermatológica por la Dra. Karla Andrade en Machala.",
    category: "Dermatología clínica",
    diagnosis: "Pilomatricoma (tumor benigno del folículo piloso)",
    datePublished: "2026-10-28",
    dateModified: "2026-10-28",
    readingMin: 4,
    relatedEspecialidad: "dermatologia-clinica",
    relatedPrompt: "¿Tienes un bulto bajo la piel que te preocupa?",
    lead:
      "Una paciente de 23 años consultó por un bulto duro bajo la piel, que se notaba al pellizcar la zona. Por su dureza y su crecimiento, generaba preocupación. El diagnóstico fue pilomatricoma, un tumor benigno, y se resolvió con cirugía dermatológica.",
    sections: [
      {
        h: "El caso",
        p: [
          "Paciente femenina de 23 años, que consultó por un nódulo duro y móvil bajo la piel, perceptible sobre todo al pellizcar la zona entre los dedos. No presentaba dolor, pero su consistencia firme y su presencia sostenida en el tiempo motivaron la consulta."
        ]
      },
      {
        h: "¿Qué es un pilomatricoma?",
        p: [
          "Es un tumor benigno que se origina en las células de la matriz del folículo piloso, la estructura de la piel que da origen al pelo. Es una de las lesiones benignas más frecuentes en piel y, antes de la cirugía, suele confundirse con un quiste.",
          "Por su consistencia muy dura al tacto y porque a veces crece de forma visible, puede generar preocupación en el paciente, como si se tratara de algo maligno. Sin embargo, es un tumor benigno: no se trata de cáncer de piel."
        ]
      },
      {
        h: "La cirugía",
        p: [
          "Se realizó la extirpación quirúrgica completa de la lesión mediante cirugía dermatológica, en consultorio. Retirar la totalidad del tumor, con su cápsula, es importante para evitar que vuelva a aparecer en la misma zona."
        ],
        img: {
          src: "/casos/pilomatricoma-extirpacion.jpg",
          alt: "Pilomatricoma antes de la cirugía y la pieza quirúrgica extirpada, caso tratado por la Dra. Karla Andrade en Machala.",
          caption: "Izquierda: la lesión antes de la cirugía. Derecha: la pieza extirpada, con el aspecto irregular y lobulado característico de este tumor."
        }
      },
      {
        h: "El resultado",
        p: [
          "La lesión se retiró por completo. El aspecto irregular, lobulado y de superficie dura que se observa en la pieza quirúrgica es característico del pilomatricoma, aunque a simple vista pueda parecer alarmante."
        ]
      }
    ],
    keyMessages: [
      "El pilomatricoma es un tumor benigno del folículo piloso, no un cáncer de piel, aunque su consistencia dura pueda generar esa preocupación.",
      "Antes de la cirugía suele confundirse con un quiste: el examen dermatológico ayuda a diferenciarlos.",
      "La cirugía, con extirpación completa de la lesión, es el tratamiento indicado y resuelve el cuadro.",
      "Ante cualquier bulto nuevo o que crece bajo la piel, una evaluación dermatológica permite un diagnóstico certero."
    ],
    consentNote:
      "Caso publicado con el consentimiento informado y expreso de la paciente para el uso médico y publicitario de estas imágenes. Los resultados pueden variar en cada paciente y no sustituyen una consulta médica.",
    cta: {
      title: "¿Tienes un bulto bajo la piel que te preocupa?",
      text: "Una evaluación dermatológica permite diferenciarlo de otras lesiones y, si corresponde, planificar su extirpación.",
      buttonLabel: "Agendar evaluación de la piel"
    }
  },
  {
    slug: "alopecia-androgenetica-coronilla-hombre-46-anos",
    title: "Alopecia androgenética en la coronilla: mejoría de densidad en un hombre de 46 años",
    cardTitle: "Alopecia androgenética en la coronilla",
    cardExcerpt: "Evolución a los 3 meses de tratamiento combinado",
    subtitle: "Hombre de 46 años",
    excerpt:
      "Hombre de 46 años con una zona de menor densidad capilar en la coronilla. Tratamiento combinado con PRP, mesoterapia capilar y tratamiento oral, con mejoría visible a los 3 meses.",
    seoTitle: "Alopecia Androgenética en la Coronilla: Caso Clínico | Dra. Karla Andrade",
    seoDescription:
      "Caso clínico de alopecia androgenética en la coronilla de un hombre de 46 años, tratado por la Dra. Karla Andrade en Machala con PRP, mesoterapia y tratamiento oral.",
    category: "Tricología",
    diagnosis: "Alopecia androgenética (patrón de coronilla)",
    datePublished: "2026-10-30",
    dateModified: "2026-10-30",
    readingMin: 3,
    relatedEspecialidad: "tricologia-y-salud-capilar",
    relatedPrompt: "¿Notas menos densidad o una zona más despejada en la coronilla?",
    relatedCasos: ["alopecia-androgenetica-entradas-hombre-44-anos", "trasplante-capilar-evolucion-a-5-anos"],
    lead:
      "Un hombre de 46 años consultó por una zona de menor densidad capilar, bien visible en la coronilla. El diagnóstico fue alopecia androgenética. Este es el tratamiento combinado indicado y la evolución observada a los 3 meses.",
    sections: [
      {
        h: "El caso",
        p: [
          "Paciente masculino de 46 años, con pérdida progresiva de densidad capilar en la zona de la coronilla, donde se notaba una zona más despejada, de piel visible entre el cabello. Un patrón típico de la alopecia androgenética a esta edad."
        ]
      },
      {
        h: "Vista de coronilla",
        compare: {
          antesSrc: "/casos/alopecia-androgenetica-coronilla-antes.jpg",
          antesAlt: "Alopecia androgenética en la coronilla antes del tratamiento, caso de hombre de 46 años",
          antesW: 800,
          antesH: 1003,
          despuesSrc: "/casos/alopecia-androgenetica-coronilla-despues.jpg",
          despuesAlt: "Mejoría de la densidad capilar en la coronilla después de 3 meses de tratamiento",
          despuesW: 800,
          despuesH: 1039
        }
      },
      {
        h: "El tratamiento",
        p: [
          "Se indicó un tratamiento combinado: plasma rico en plaquetas (PRP), mesoterapia capilar y tratamiento oral, bajo supervisión médica."
        ]
      },
      {
        h: "El resultado, a los 3 meses",
        p: [
          "A los 3 meses de tratamiento se observa una mejoría notoria de la densidad capilar en la coronilla, con menos piel visible entre el cabello. La alopecia androgenética es una condición progresiva y crónica: sostener el tratamiento en el tiempo es lo que permite mantener y seguir mejorando estos resultados."
        ]
      }
    ],
    keyMessages: [
      "La alopecia androgenética también afecta a la coronilla, no solo a la línea frontal.",
      "Combinar PRP, mesoterapia y tratamiento oral suele dar mejores resultados que depender de un solo enfoque.",
      "Es una condición progresiva y crónica: sostener el tratamiento en el tiempo es lo que permite mantener los resultados.",
      "Cada caso evoluciona de forma distinta: los resultados pueden variar entre pacientes."
    ],
    consentNote:
      "Caso publicado con el consentimiento informado y expreso del paciente para el uso médico y publicitario de estas imágenes. Las fotografías muestran únicamente la zona de la coronilla, sin rasgos del rostro que permitan identificarlo. Los resultados pueden variar en cada paciente y no sustituyen una consulta médica.",
    cta: {
      title: "¿Notas menos densidad o una zona más despejada en la coronilla?",
      text: "Una evaluación dermatológica permite confirmar el diagnóstico y diseñar un tratamiento combinado adecuado para cada caso.",
      buttonLabel: "Agendar evaluación capilar"
    }
  },
  {
    slug: "caida-de-cabello-en-mujer-linea-media-2-meses",
    title: "Caída de cabello en mujeres: evolución del ensanchamiento de la línea media",
    cardTitle: "Caída de cabello en la línea media",
    cardExcerpt: "Evolución a los 2 meses de tratamiento",
    subtitle: "Mujer de 34 años",
    excerpt:
      "Mujer de 34 años con ensanchamiento de la línea media del cabello, un patrón frecuente de caída en mujeres. Evolución a los 2 meses de un diagnóstico y tratamiento adecuados.",
    seoTitle: "Caída de Cabello en Mujeres: Caso Clínico en Machala | Dra. Karla Andrade",
    seoDescription:
      "Caso clínico de caída de cabello en una paciente mujer, con ensanchamiento de la línea media, tratada por la Dra. Karla Andrade en Machala.",
    category: "Tricología",
    diagnosis: "Alopecia de patrón femenino, con ensanchamiento de la línea media",
    datePublished: "2026-10-30",
    dateModified: "2026-10-30",
    readingMin: 3,
    relatedEspecialidad: "tricologia-y-salud-capilar",
    relatedPrompt: "¿Notas tu línea media más ancha o el cuero cabelludo más visible?",
    relatedCasos: ["caida-de-cabello-en-paciente-joven-evolucion", "efluvio-telogeno-agudo-recuperacion-con-prp-y-mesoterapia"],
    lead:
      "Una mujer de 34 años consultó por un ensanchamiento progresivo de la línea media del cabello, con más cuero cabelludo visible en esa zona. Este es el antes y el después, a los 2 meses de un diagnóstico y tratamiento dermatológico adecuados.",
    sections: [
      {
        h: "El caso",
        p: [
          "Paciente femenina de 34 años, que consultó por un ensanchamiento progresivo de la línea media de su cabello, con mayor visibilidad del cuero cabelludo en esa zona. Un patrón de caída muy frecuente en mujeres y que suele generar preocupación estética."
        ]
      },
      {
        h: "El resultado",
        img: {
          src: "/casos/alopecia-femenina-linea-media-antes.jpg",
          alt: "Ensanchamiento de la línea media del cabello en una paciente mujer, antes del tratamiento",
          caption: "Antes del tratamiento."
        }
      },
      {
        img: {
          src: "/casos/alopecia-femenina-linea-media-despues.jpg",
          alt: "Mejoría de la línea media del cabello en una paciente mujer, después de 2 meses de tratamiento",
          caption: "Después de 2 meses de tratamiento. Los resultados pueden variar en cada paciente."
        }
      },
      {
        h: "La evolución",
        p: [
          "Con el diagnóstico correcto y un tratamiento dermatológico adecuado, a los 2 meses se observa una mejoría visible: la línea media se ve más poblada y con menos cuero cabelludo expuesto."
        ]
      }
    ],
    keyMessages: [
      "La caída de cabello en mujeres también tiene tratamiento, y el ensanchamiento de la línea media es uno de los patrones más frecuentes de consultar.",
      "Un diagnóstico dermatológico permite identificar la causa y elegir el tratamiento adecuado para cada caso.",
      "Cada caso evoluciona de forma distinta: los resultados pueden variar entre pacientes."
    ],
    consentNote:
      "Caso publicado con el consentimiento informado y expreso de la paciente para el uso médico y publicitario de estas imágenes. Las fotografías muestran únicamente la zona superior del cuero cabelludo, sin rasgos del rostro que permitan identificarla. Los resultados pueden variar en cada paciente y no sustituyen una consulta médica.",
    cta: {
      title: "¿Notas tu línea media más ancha o el cuero cabelludo más visible?",
      text: "Una evaluación dermatológica permite identificar la causa de la caída y diseñar un tratamiento adecuado.",
      buttonLabel: "Agendar evaluación capilar"
    }
  },
  {
    slug: "alopecia-androgenetica-entradas-hombre-44-anos",
    title: "Alopecia androgenética en las entradas: mejoría en un hombre de 44 años",
    cardTitle: "Alopecia androgenética en las entradas",
    cardExcerpt: "Evolución con tratamiento dermatológico personalizado",
    subtitle: "Hombre de 44 años",
    excerpt:
      "Hombre de 44 años con entradas marcadas y pérdida de densidad en la zona frontal. Evolución con un diagnóstico y tratamiento dermatológico personalizado.",
    seoTitle: "Alopecia Androgenética en las Entradas: Caso Clínico | Dra. Karla Andrade",
    seoDescription:
      "Caso clínico de alopecia androgenética con entradas marcadas en un hombre de 44 años, tratado por la Dra. Karla Andrade en Machala.",
    category: "Tricología",
    diagnosis: "Alopecia androgenética (patrón de entradas frontales)",
    datePublished: "2026-10-30",
    dateModified: "2026-10-30",
    readingMin: 3,
    relatedEspecialidad: "tricologia-y-salud-capilar",
    relatedPrompt: "¿Notas tus entradas más marcadas o menos densidad al frente?",
    relatedCasos: ["alopecia-androgenetica-meso-prp-hombre-27-anos", "trasplante-capilar-evolucion-a-5-anos"],
    lead:
      "Un hombre de 44 años consultó por entradas marcadas y menor densidad capilar en la zona frontal. El diagnóstico fue alopecia androgenética. Este es el antes y el después, con un tratamiento dermatológico personalizado.",
    sections: [
      {
        h: "El caso",
        p: [
          "Paciente masculino de 44 años, con entradas marcadas y pérdida progresiva de densidad en la zona frontal del cuero cabelludo, un patrón característico de la alopecia androgenética en el hombre."
        ]
      },
      {
        h: "El resultado",
        img: {
          src: "/casos/alopecia-androgenetica-entradas-antes.jpg",
          alt: "Entradas marcadas por alopecia androgenética en un paciente hombre, antes del tratamiento",
          caption: "Antes del tratamiento."
        }
      },
      {
        img: {
          src: "/casos/alopecia-androgenetica-entradas-despues.jpg",
          alt: "Mejoría de la densidad capilar en la zona frontal después del tratamiento",
          caption: "Después del tratamiento. Los resultados pueden variar en cada paciente."
        }
      },
      {
        h: "La evolución",
        p: [
          "Con el diagnóstico correcto y un tratamiento dermatológico personalizado, se observa una mejoría visible en la densidad de la zona frontal, con un contorno más poblado y menos cuero cabelludo expuesto."
        ]
      }
    ],
    keyMessages: [
      "Las entradas marcadas en el hombre suelen responder bien a un tratamiento dermatológico cuando se indican a tiempo.",
      "Un diagnóstico correcto permite diseñar un tratamiento personalizado para cada tipo y patrón de caída.",
      "Cada caso evoluciona de forma distinta: los resultados pueden variar entre pacientes."
    ],
    consentNote:
      "Caso publicado con el consentimiento informado y expreso del paciente para el uso médico y publicitario de estas imágenes. Las fotografías muestran únicamente la zona frontal del cuero cabelludo, sin rasgos del rostro que permitan identificarlo. Los resultados pueden variar en cada paciente y no sustituyen una consulta médica.",
    cta: {
      title: "¿Notas tus entradas más marcadas o menos densidad al frente?",
      text: "Una evaluación dermatológica permite confirmar el diagnóstico y diseñar un tratamiento personalizado adecuado.",
      buttonLabel: "Agendar evaluación capilar"
    }
  },
  {
    slug: "alopecia-androgenetica-tratamiento-medico-hombre-28-anos",
    title: "Alopecia androgenética: mejoría a los 4 meses sin cirugía, en un hombre de 28 años",
    cardTitle: "Alopecia androgenética sin cirugía",
    cardExcerpt: "Evolución a los 4 meses de tratamiento médico",
    subtitle: "Hombre de 28 años",
    excerpt:
      "Hombre de 28 años con pérdida de densidad en la zona frontal. Mejoría visible a los 4 meses de tratamiento médico dermatológico, sin cirugía ni trasplante.",
    seoTitle: "Alopecia Androgenética sin Cirugía: Caso Clínico | Dra. Karla Andrade",
    seoDescription:
      "Caso clínico de alopecia androgenética en un hombre de 28 años, con mejoría a los 4 meses de tratamiento médico dermatológico, sin cirugía, por la Dra. Karla Andrade en Machala.",
    category: "Tricología",
    diagnosis: "Alopecia androgenética",
    datePublished: "2026-10-30",
    dateModified: "2026-10-30",
    readingMin: 3,
    relatedEspecialidad: "tricologia-y-salud-capilar",
    relatedPrompt: "¿Notas menos densidad y quieres evitar llegar a una cirugía?",
    relatedCasos: ["alopecia-androgenetica-meso-prp-hombre-27-anos", "alopecia-androgenetica-entradas-hombre-44-anos"],
    lead:
      "Un hombre de 28 años consultó por pérdida de densidad capilar en la zona frontal. El diagnóstico fue alopecia androgenética. A los 4 meses de tratamiento médico dermatológico, sin cirugía ni trasplante, se observa una mejoría visible.",
    sections: [
      {
        h: "El caso",
        p: [
          "Paciente masculino de 28 años, con pérdida progresiva de densidad capilar en la zona frontal, compatible con alopecia androgenética: la causa más frecuente de caída de cabello, de origen hormonal y genético."
        ]
      },
      {
        h: "El resultado",
        img: {
          src: "/casos/alopecia-androgenetica-28-anos-antes.jpg",
          alt: "Alopecia androgenética en la zona frontal en un paciente de 28 años, antes del tratamiento",
          caption: "Antes del tratamiento."
        }
      },
      {
        img: {
          src: "/casos/alopecia-androgenetica-28-anos-despues.jpg",
          alt: "Mejoría de la densidad capilar después de 4 meses de tratamiento médico, sin cirugía",
          caption: "Después de 4 meses de tratamiento médico, sin cirugía ni trasplante. Los resultados pueden variar en cada paciente."
        }
      },
      {
        h: "La evolución",
        p: [
          "Con un tratamiento médico dermatológico, sin necesidad de cirugía ni trasplante capilar, se observa a los 4 meses una mejoría notoria en la densidad de la zona frontal. La alopecia androgenética es una condición progresiva y crónica: sostener el tratamiento en el tiempo es lo que permite mantener y seguir mejorando estos resultados."
        ]
      }
    ],
    keyMessages: [
      "No toda alopecia androgenética necesita cirugía: un tratamiento médico bien indicado puede dar resultados visibles.",
      "Cuanto antes se trata, mejor suele responder el folículo que todavía está activo.",
      "Es una condición progresiva y crónica: sostener el tratamiento en el tiempo es lo que permite mantener los resultados.",
      "Cada caso evoluciona de forma distinta: los resultados pueden variar entre pacientes."
    ],
    consentNote:
      "Caso publicado con el consentimiento informado y expreso del paciente para el uso médico y publicitario de estas imágenes. Las fotografías muestran únicamente la zona frontal del cuero cabelludo, sin rasgos del rostro que permitan identificarlo. Los resultados pueden variar en cada paciente y no sustituyen una consulta médica.",
    cta: {
      title: "¿Notas menos densidad y quieres evitar llegar a una cirugía?",
      text: "Una evaluación dermatológica permite confirmar el diagnóstico y empezar a tiempo un tratamiento médico adecuado.",
      buttonLabel: "Agendar evaluación capilar"
    }
  },
  {
    slug: "alopecia-androgenetica-meso-prp-hombre-27-anos",
    title: "Alopecia androgenética: mejoría a los 3 meses con mesoterapia y PRP, en un hombre de 27 años",
    cardTitle: "Alopecia androgenética con meso y PRP",
    cardExcerpt: "Evolución a los 3 meses de tratamiento",
    subtitle: "Hombre de 27 años",
    excerpt:
      "Hombre de 27 años con alopecia androgenética en la zona frontal. Mejoría visible a los 3 meses de tratamiento con mesoterapia capilar y plasma rico en plaquetas (PRP).",
    seoTitle: "Alopecia Androgenética con Mesoterapia y PRP: Caso Clínico | Dra. Karla Andrade",
    seoDescription:
      "Caso clínico de alopecia androgenética en un hombre de 27 años, con mejoría a los 3 meses de mesoterapia capilar y PRP, por la Dra. Karla Andrade en Machala.",
    category: "Tricología",
    diagnosis: "Alopecia androgenética",
    datePublished: "2026-10-30",
    dateModified: "2026-10-30",
    readingMin: 3,
    relatedEspecialidad: "tricologia-y-salud-capilar",
    relatedPrompt: "¿Notas menos densidad en la zona frontal?",
    relatedCasos: ["alopecia-androgenetica-tratamiento-medico-hombre-28-anos", "alopecia-androgenetica-prp-mesoterapia-tratamiento-oral"],
    lead:
      "Un hombre de 27 años consultó por pérdida de densidad capilar en la zona frontal. El diagnóstico fue alopecia androgenética. A los 3 meses de tratamiento con mesoterapia capilar y plasma rico en plaquetas (PRP) se observa una mejoría visible.",
    sections: [
      {
        h: "El caso",
        p: [
          "Paciente masculino de 27 años, con pérdida progresiva de densidad capilar en la zona frontal, compatible con alopecia androgenética: la causa más frecuente de caída de cabello, de origen hormonal y genético."
        ]
      },
      {
        h: "El resultado",
        img: {
          src: "/casos/alopecia-androgenetica-27-anos-antes.jpg",
          alt: "Alopecia androgenética en la zona frontal en un paciente de 27 años, antes del tratamiento",
          caption: "Antes del tratamiento."
        }
      },
      {
        img: {
          src: "/casos/alopecia-androgenetica-27-anos-despues.jpg",
          alt: "Mejoría de la densidad capilar después de 3 meses de mesoterapia capilar y PRP",
          caption: "Después de 3 meses de mesoterapia capilar y PRP. Los resultados pueden variar en cada paciente."
        }
      },
      {
        h: "El tratamiento",
        p: [
          "Se indicó un tratamiento combinado de mesoterapia capilar y plasma rico en plaquetas (PRP), bajo supervisión médica."
        ]
      },
      {
        h: "La evolución",
        p: [
          "A los 3 meses de tratamiento se observa una mejoría notoria en la densidad de la zona frontal. La alopecia androgenética es una condición progresiva y crónica: sostener el tratamiento en el tiempo es lo que permite mantener y seguir mejorando estos resultados."
        ]
      }
    ],
    keyMessages: [
      "Combinar mesoterapia capilar y PRP suele dar mejores resultados que depender de un solo enfoque.",
      "Cuanto antes se trata, mejor suele responder el folículo que todavía está activo.",
      "Es una condición progresiva y crónica: sostener el tratamiento en el tiempo es lo que permite mantener los resultados.",
      "Cada caso evoluciona de forma distinta: los resultados pueden variar entre pacientes."
    ],
    consentNote:
      "Caso publicado con el consentimiento informado y expreso del paciente para el uso médico y publicitario de estas imágenes. Las fotografías muestran únicamente la zona frontal del cuero cabelludo, sin rasgos del rostro que permitan identificarlo. Los resultados pueden variar en cada paciente y no sustituyen una consulta médica.",
    cta: {
      title: "¿Notas menos densidad en la zona frontal?",
      text: "Una evaluación dermatológica permite confirmar el diagnóstico y diseñar un tratamiento combinado adecuado.",
      buttonLabel: "Agendar evaluación capilar"
    }
  },
  {
    slug: "aumento-de-labio-superior-con-acido-hialuronico",
    title: "Aumento de labio superior con ácido hialurónico",
    cardTitle: "Aumento de labios con ácido hialurónico",
    cardExcerpt: "Resultado natural en el labio superior",
    excerpt:
      "Paciente que deseaba un aumento natural del labio superior, tratada con ácido hialurónico.",
    seoTitle: "Aumento de Labios con Ácido Hialurónico | Caso Clínico en Machala",
    seoDescription:
      "Caso clínico de aumento de labio superior con ácido hialurónico, con un resultado natural, por la Dra. Karla Andrade en Machala.",
    category: "Medicina estética",
    diagnosis: "Deseo de aumento y definición del labio superior",
    datePublished: "2026-10-30",
    dateModified: "2026-10-30",
    readingMin: 3,
    relatedEspecialidad: "medicina-estetica",
    relatedPrompt: "¿Te interesa un tratamiento estético con criterio médico?",
    lead:
      "Paciente que consultó porque deseaba un aumento del labio superior, manteniendo un resultado natural y proporcionado a sus rasgos. Se trató con ácido hialurónico.",
    sections: [
      {
        h: "El resultado",
        img: {
          src: "/casos/labios-acido-hialuronico-antes.jpg",
          alt: "Labio superior antes del tratamiento con ácido hialurónico, caso tratado por la Dra. Karla Andrade en Machala.",
          caption: "Antes del tratamiento."
        }
      },
      {
        img: {
          src: "/casos/labios-acido-hialuronico-despues.jpg",
          alt: "Labio superior después del tratamiento con ácido hialurónico, con un resultado natural.",
          caption: "Después del tratamiento con ácido hialurónico. Los resultados pueden variar en cada paciente."
        }
      },
      {
        h: "El tratamiento",
        p: [
          "Se realizó un tratamiento de aumento labial con ácido hialurónico, respetando la proporción natural del rostro para lograr un resultado armónico, sin perder la forma propia del labio."
        ]
      }
    ],
    keyMessages: [
      "Un buen resultado en labios no busca cambiar tus rasgos, sino realzarlos de forma natural y proporcionada."
    ],
    consentNote:
      "Caso publicado con el consentimiento informado y expreso de la paciente para el uso médico y publicitario de estas imágenes. Los resultados pueden variar en cada paciente y no sustituyen una consulta médica.",
    ctaLabel: "Agenda tu valoración"
  },
  {
    slug: "hemangioma-infantil-evolucion-con-tratamiento",
    title: "Hemangioma infantil: evolución con tratamiento dermatológico pediátrico",
    cardTitle: "Hemangioma infantil",
    cardExcerpt: "Evolución de los 3 a los 7 meses de vida",
    subtitle: "Bebé de 3 meses al inicio del tratamiento",
    excerpt:
      "Bebé con un hemangioma infantil en la mejilla. Evolución con tratamiento dermatológico pediátrico, desde los 3 hasta los 7 meses de vida.",
    seoTitle: "Hemangioma Infantil: Caso Clínico en Machala | Dra. Karla Andrade",
    seoDescription:
      "Caso clínico de hemangioma infantil en la mejilla, con evolución favorable gracias a un tratamiento dermatológico pediátrico, por la Dra. Karla Andrade en Machala.",
    category: "Dermatología clínica",
    diagnosis: "Hemangioma infantil",
    datePublished: "2026-11-06",
    dateModified: "2026-11-06",
    readingMin: 3,
    relatedEspecialidad: "dermatologia-pediatrica",
    relatedPrompt: "¿Tu bebé tiene una mancha o bulto que apareció en los primeros meses de vida?",
    lead:
      "Un bebé llegó a la consulta a los 3 meses de vida con un hemangioma infantil en la mejilla, una lesión vascular de color rojo-violáceo y en relieve. Con un diagnóstico y un tratamiento dermatológico pediátrico adecuados, a los 7 meses se observa una evolución favorable.",
    sections: [
      {
        h: "El caso",
        p: [
          "Bebé que a los 3 meses de vida presentaba un hemangioma infantil en la mejilla: una lesión vascular, de color rojo intenso a violáceo, con relieve sobre la piel. Los hemangiomas infantiles son los tumores benignos más frecuentes en bebés y suelen aparecer en las primeras semanas de vida."
        ]
      },
      {
        h: "El resultado",
        img: {
          src: "/casos/hemangioma-infantil-antes.jpg",
          alt: "Hemangioma infantil en la mejilla de un bebé de 3 meses, antes del tratamiento",
          caption: "A los 3 meses de vida, al inicio del tratamiento."
        }
      },
      {
        img: {
          src: "/casos/hemangioma-infantil-despues.jpg",
          alt: "Evolución del hemangioma infantil a los 7 meses de vida, con tratamiento dermatológico pediátrico",
          caption: "A los 7 meses de vida. Los resultados pueden variar en cada paciente."
        }
      },
      {
        h: "La evolución",
        p: [
          "Con un diagnóstico oportuno y un tratamiento dermatológico pediátrico, el hemangioma mostró una evolución favorable entre los 3 y los 7 meses de vida, con una reducción visible de su tamaño y su coloración."
        ]
      }
    ],
    keyMessages: [
      "Los hemangiomas infantiles son los tumores benignos más frecuentes en bebés.",
      "Muchos hemangiomas tienen una ventana de oportunidad en la que el tratamiento es más efectivo: una evaluación oportuna amplía las opciones disponibles.",
      "No todo hemangioma necesita tratamiento, pero sí una evaluación dermatológica para decidirlo caso por caso.",
      "La dermatología pediátrica también forma parte de la consulta: no solo se atienden adultos."
    ],
    consentNote:
      "Caso publicado con el consentimiento informado de los padres o representantes legales del bebé, para el uso médico y publicitario de estas imágenes. Las fotografías evitan mostrar los ojos y la frente. Los resultados pueden variar en cada paciente y no sustituyen una consulta médica.",
    cta: {
      title: "¿Tu bebé tiene una mancha o bulto que apareció en los primeros meses de vida?",
      text: "Una evaluación dermatológica pediátrica oportuna permite confirmar el diagnóstico y decidir si necesita tratamiento.",
      buttonLabel: "Agendar evaluación pediátrica"
    }
  },
  {
    slug: "efluvio-telogeno-agudo-recuperacion-con-prp-y-mesoterapia",
    title: "Efluvio telógeno agudo: recuperación con PRP y mesoterapia capilar",
    cardTitle: "Efluvio telógeno agudo",
    cardExcerpt: "Evolución a los 3 meses, sin tratamiento oral",
    subtitle: "Paciente femenina",
    excerpt:
      "Paciente femenina con caída de cabello difusa por efluvio telógeno agudo, con estudios de laboratorio normales. Mejoría a los 3 meses con plasma rico en plaquetas y mesoterapia capilar, sin tratamiento oral.",
    seoTitle: "Efluvio Telógeno Agudo: Caso Clínico en Machala | Dra. Karla Andrade",
    seoDescription:
      "Caso clínico de efluvio telógeno agudo, con mejoría a los 3 meses de PRP y mesoterapia capilar, por la Dra. Karla Andrade en Machala.",
    category: "Tricología",
    diagnosis: "Efluvio telógeno agudo",
    datePublished: "2026-11-14",
    dateModified: "2026-11-14",
    readingMin: 4,
    relatedEspecialidad: "tricologia-y-salud-capilar",
    relatedPrompt: "¿Notas una caída de cabello más intensa de lo habitual, en todo el cuero cabelludo?",
    relatedCasos: ["recuperacion-densidad-capilar", "caida-de-cabello-en-mujer-linea-media-2-meses"],
    lead:
      "Una paciente consultó por una caída de cabello más intensa de lo habitual, difusa en todo el cuero cabelludo. Los estudios de laboratorio resultaron normales, y el diagnóstico fue efluvio telógeno agudo. A los 3 meses de tratamiento con plasma rico en plaquetas y mesoterapia capilar, sin necesidad de tratamiento oral, se observa una mejoría visible.",
    sections: [
      {
        h: "El caso",
        p: [
          "Paciente femenina que consultó por una caída de cabello difusa, más intensa de lo habitual, sin un patrón localizado. Se solicitaron estudios de laboratorio para descartar causas de fondo (como alteraciones de tiroides, hierro u otros déficits), y los resultados fueron normales."
        ]
      },
      {
        h: "¿Qué es el efluvio telógeno agudo?",
        p: [
          "Es una caída de cabello difusa y temporal, en la que un número mayor de folículos del que es habitual pasa de forma simultánea a la fase de reposo (telógeno) y se desprende. Suele desencadenarse por un evento puntual —estrés físico o emocional, una enfermedad, una cirugía, un cambio hormonal— semanas antes de que se note la caída. A diferencia de otras causas de caída, el folículo no está dañado de forma permanente."
        ]
      },
      {
        h: "Antes del tratamiento",
        img: {
          src: "/casos/efluvio-telogeno-agudo-antes.jpg",
          alt: "Caída de cabello difusa por efluvio telógeno agudo, antes del tratamiento",
          caption: "Antes del tratamiento."
        }
      },
      {
        h: "El resultado, a los 3 meses",
        img: {
          src: "/casos/efluvio-telogeno-agudo-despues.jpg",
          alt: "Mejoría de la densidad capilar a los 3 meses de PRP y mesoterapia, sin tratamiento oral",
          caption: "A los 3 meses de tratamiento, sin tratamiento oral. Los resultados pueden variar en cada paciente."
        }
      },
      {
        h: "El tratamiento",
        p: [
          "Con estudios de laboratorio normales y el diagnóstico de efluvio telógeno agudo, se indicó un tratamiento con plasma rico en plaquetas (PRP) y mesoterapia capilar, sin necesidad de tratamiento oral en este caso. A los 3 meses se observa una mejoría visible de la densidad capilar."
        ]
      }
    ],
    keyMessages: [
      "El efluvio telógeno agudo es una caída de cabello difusa y temporal, no una pérdida permanente del folículo.",
      "Los estudios de laboratorio son importantes para descartar causas de fondo antes de definir el tratamiento.",
      "No todos los casos necesitan tratamiento oral: el plan se adapta a cada paciente.",
      "Cada caso evoluciona de forma distinta: los resultados pueden variar entre pacientes."
    ],
    consentNote:
      "Caso publicado con el consentimiento informado y expreso de la paciente para el uso médico y publicitario de estas imágenes. Las fotografías muestran únicamente la línea de implantación del cabello, sin rasgos del rostro que permitan identificarla. Los resultados pueden variar en cada paciente y no sustituyen una consulta médica.",
    cta: {
      title: "¿Notas una caída de cabello más intensa de lo habitual, en todo el cuero cabelludo?",
      text: "Una evaluación dermatológica, con los estudios adecuados, permite identificar la causa y el tratamiento indicado para cada caso.",
      buttonLabel: "Agendar evaluación capilar"
    }
  },
  {
    slug: "trasplante-capilar-evolucion-a-5-anos",
    title: "Trasplante capilar: evolución a 5 años de seguimiento",
    cardTitle: "Trasplante capilar a largo plazo",
    cardExcerpt: "Seguimiento a 5 años, con tratamiento médico continuo",
    subtitle: "Hombre de 36 años al momento del trasplante",
    excerpt:
      "Hombre de 36 años al momento del trasplante capilar, con seguimiento a 5 años. El trasplante se mantuvo con tratamiento médico oral continuo durante 4 años.",
    seoTitle: "Trasplante Capilar: Evolución a 5 Años | Dra. Karla Andrade",
    seoDescription:
      "Caso clínico de trasplante capilar con seguimiento a 5 años, sostenido con tratamiento médico oral continuo, por la Dra. Karla Andrade en Machala.",
    category: "Tricología",
    diagnosis: "Alopecia androgenética, tratada con trasplante capilar",
    datePublished: "2026-11-20",
    dateModified: "2026-11-20",
    readingMin: 4,
    relatedEspecialidad: "tricologia-y-salud-capilar",
    relatedPrompt: "¿Estás considerando un trasplante capilar?",
    relatedCasos: ["alopecia-androgenetica-coronilla-hombre-46-anos", "recuperacion-densidad-capilar"],
    lead:
      "Un hombre de 36 años, con alopecia androgenética en la zona frontal, se realizó un trasplante capilar en 2021. Este es su seguimiento a 5 años, con tratamiento médico oral continuo durante 4 años para mantener y fortalecer el resultado a largo plazo.",
    sections: [
      {
        h: "El caso",
        p: [
          "Paciente masculino de 36 años al momento del trasplante, con alopecia androgenética y pérdida de densidad marcada en la zona frontal. Se realizó un trasplante capilar en 2021, acompañado de tratamiento médico oral continuo en los años posteriores."
        ]
      },
      {
        h: "2021 · Antes del trasplante",
        img: {
          src: "/casos/trasplante-capilar-2021-antes.jpg",
          alt: "Alopecia androgenética en la zona frontal antes del trasplante capilar, 2021",
          caption: "Antes del trasplante."
        }
      },
      {
        h: "2022 · Un año después",
        img: {
          src: "/casos/trasplante-capilar-2022-1ano.jpg",
          alt: "Resultado del trasplante capilar un año después, 2022",
          caption: "Un año después del trasplante."
        }
      },
      {
        h: "2026 · Cinco años después",
        img: {
          src: "/casos/trasplante-capilar-2026-5anos.jpg",
          alt: "Resultado del trasplante capilar a los 5 años de seguimiento, 2026",
          caption: "Cinco años después del trasplante. Los resultados pueden variar en cada paciente."
        }
      },
      {
        h: "El trasplante es una parte del tratamiento",
        p: [
          "El trasplante capilar reubica folículos propios del paciente hacia la zona sin densidad, pero no detiene por sí solo el proceso de la alopecia androgenética en el resto del cuero cabelludo. Por eso, en este caso, el paciente continuó con tratamiento médico oral durante 4 años después de la cirugía, con el objetivo de mantener y fortalecer el resultado a largo plazo."
        ]
      }
    ],
    keyMessages: [
      "El trasplante capilar reubica folículos, pero no reemplaza el tratamiento médico de la alopecia androgenética de fondo.",
      "Sostener el tratamiento médico después del trasplante ayuda a mantener el resultado y a proteger el cabello no trasplantado.",
      "Un seguimiento a 5 años permite evaluar la estabilidad real de un trasplante, más allá del resultado inicial.",
      "Cada caso evoluciona de forma distinta: los resultados pueden variar entre pacientes."
    ],
    consentNote:
      "Caso publicado con el consentimiento informado y expreso del paciente para el uso médico y publicitario de estas imágenes. Las fotografías muestran únicamente la zona frontal del cuero cabelludo, sin rasgos del rostro que permitan identificarlo. Los resultados pueden variar en cada paciente y no sustituyen una consulta médica.",
    cta: {
      title: "¿Estás considerando un trasplante capilar?",
      text: "Una evaluación dermatológica permite definir si eres candidato y diseñar el tratamiento médico que acompaña al trasplante para sostener el resultado en el tiempo.",
      buttonLabel: "Agendar evaluación capilar"
    }
  },
  {
    slug: "caida-de-cabello-en-paciente-joven-evolucion",
    title: "Caída de cabello en una paciente joven: evolución con tratamiento adecuado",
    cardTitle: "Caída de cabello en paciente joven",
    cardExcerpt: "Evolución con diagnóstico y tratamiento adecuados",
    subtitle: "Paciente femenina joven",
    excerpt:
      "Paciente femenina joven con caída de cabello y menor densidad en la línea media. Evolución con un diagnóstico y tratamiento dermatológico adecuados.",
    seoTitle: "Caída de Cabello en Paciente Joven: Caso Clínico | Dra. Karla Andrade",
    seoDescription:
      "Caso clínico de caída de cabello en una paciente joven, con evolución favorable tras un diagnóstico y tratamiento dermatológico adecuados, por la Dra. Karla Andrade en Machala.",
    category: "Tricología",
    diagnosis: "Caída de cabello, en estudio y tratamiento dermatológico",
    datePublished: "2026-11-21",
    dateModified: "2026-11-21",
    readingMin: 3,
    relatedEspecialidad: "tricologia-y-salud-capilar",
    relatedPrompt: "¿Notas menos densidad o tu línea media más ancha, sin importar tu edad?",
    relatedCasos: ["alopecia-areata-parches-recuperacion-en-dos-meses", "caida-de-cabello-en-mujer-linea-media-2-meses"],
    lead:
      "Una paciente joven consultó por caída de cabello y menor densidad en la línea media. Con un diagnóstico y un tratamiento dermatológico adecuados, se observa una evolución favorable.",
    sections: [
      {
        h: "El caso",
        p: [
          "Paciente femenina joven, que consultó por caída de cabello y menor densidad en la zona de la línea media. Un motivo de consulta frecuente, que no se limita a un solo grupo de edad."
        ]
      },
      {
        h: "Antes del tratamiento",
        img: {
          src: "/casos/caida-cabello-paciente-joven-antes.jpg",
          alt: "Caída de cabello en una paciente joven, antes del tratamiento",
          caption: "Antes del tratamiento."
        }
      },
      {
        h: "El resultado",
        img: {
          src: "/casos/caida-cabello-paciente-joven-despues.jpg",
          alt: "Evolución de la caída de cabello en una paciente joven, tras el tratamiento",
          caption: "Después del tratamiento. Los resultados pueden variar en cada paciente."
        }
      },
      {
        h: "La evolución",
        p: [
          "Con el diagnóstico correcto y un tratamiento dermatológico adecuado a su caso, se observa una evolución favorable de la densidad capilar."
        ]
      }
    ],
    keyMessages: [
      "La caída de cabello no es solo un tema de adultos mayores: también afecta a pacientes jóvenes y tiene tratamiento.",
      "Un diagnóstico dermatológico permite identificar la causa real antes de definir el tratamiento.",
      "Cada caso evoluciona de forma distinta: los resultados pueden variar entre pacientes."
    ],
    consentNote:
      "Caso publicado con el consentimiento informado y expreso de la paciente para el uso médico y publicitario de estas imágenes. Las fotografías muestran únicamente la zona superior del cuero cabelludo, sin rasgos del rostro que permitan identificarla. Los resultados pueden variar en cada paciente y no sustituyen una consulta médica.",
    cta: {
      title: "¿Notas menos densidad o tu línea media más ancha, sin importar tu edad?",
      text: "Una evaluación dermatológica permite identificar la causa de la caída y el tratamiento adecuado para cada caso.",
      buttonLabel: "Agendar evaluación capilar"
    }
  },
  {
    slug: "relleno-y-perfilado-de-labios-con-acido-hialuronico",
    title: "Relleno y perfilado de labios con ácido hialurónico",
    cardTitle: "Relleno y perfilado de labios",
    cardExcerpt: "Resultado natural, vista frontal y de perfil",
    excerpt:
      "Paciente que deseaba un relleno y perfilado de labios natural, tratada con ácido hialurónico. Resultado visto de frente y de perfil.",
    seoTitle: "Relleno y Perfilado de Labios | Caso Clínico en Machala",
    seoDescription:
      "Caso clínico de relleno y perfilado de labios con ácido hialurónico, con un resultado natural, por la Dra. Karla Andrade en Machala.",
    category: "Medicina estética",
    diagnosis: "Deseo de relleno y perfilado labial",
    datePublished: "2026-11-23",
    dateModified: "2026-11-23",
    readingMin: 3,
    relatedEspecialidad: "medicina-estetica",
    relatedPrompt: "¿Te interesa un tratamiento estético con criterio médico?",
    lead:
      "Paciente que consultó porque deseaba un relleno y perfilado de labios, buscando un resultado natural y proporcionado a sus rasgos. Se trató con ácido hialurónico.",
    sections: [
      {
        h: "Vista frontal",
        compare: {
          antesSrc: "/casos/relleno-labios-frontal-antes.jpg",
          antesAlt: "Labios antes del relleno con ácido hialurónico, vista frontal",
          antesW: 800,
          antesH: 779,
          despuesSrc: "/casos/relleno-labios-frontal-despues.jpg",
          despuesAlt: "Labios después del relleno con ácido hialurónico, vista frontal, resultado natural",
          despuesW: 800,
          despuesH: 882
        }
      },
      {
        h: "Vista de perfil",
        compare: {
          antesSrc: "/casos/relleno-labios-perfil-antes.jpg",
          antesAlt: "Labios antes del relleno con ácido hialurónico, vista de perfil",
          antesW: 800,
          antesH: 867,
          despuesSrc: "/casos/relleno-labios-perfil-despues.jpg",
          despuesAlt: "Labios después del relleno con ácido hialurónico, vista de perfil, resultado natural",
          despuesW: 800,
          despuesH: 953
        }
      },
      {
        h: "El tratamiento",
        p: [
          "Se realizó un tratamiento de relleno y perfilado labial con ácido hialurónico, respetando la proporción natural del rostro para lograr un resultado armónico, visible tanto de frente como de perfil."
        ]
      }
    ],
    keyMessages: [
      "Un buen perfilado de labios no busca cambiar tus rasgos, sino realzarlos de forma natural y proporcionada."
    ],
    consentNote:
      "Caso publicado con el consentimiento informado y expreso de la paciente para el uso médico y publicitario de estas imágenes. Las fotografías fueron recortadas para no mostrar los ojos, sin alterar el resto de la imagen. Los resultados pueden variar en cada paciente y no sustituyen una consulta médica.",
    ctaLabel: "Agenda tu valoración"
  },
  {
    slug: "hemangioma-infantil-en-el-antebrazo-evolucion",
    title: "Hemangioma infantil en el antebrazo: evolución con evaluación y tratamiento adecuados",
    cardTitle: "Hemangioma infantil en el antebrazo",
    cardExcerpt: "Evolución entre septiembre y diciembre",
    subtitle: "Bebé",
    excerpt:
      "Bebé con un hemangioma infantil en el antebrazo derecho. Evolución entre septiembre y diciembre, con una evaluación y un tratamiento dermatológico pediátrico adecuados.",
    seoTitle: "Hemangioma Infantil en el Antebrazo: Caso Clínico | Dra. Karla Andrade",
    seoDescription:
      "Caso clínico de hemangioma infantil en el antebrazo de un bebé, con evolución tras una evaluación y tratamiento dermatológico pediátrico adecuados, por la Dra. Karla Andrade en Machala.",
    category: "Dermatología clínica",
    diagnosis: "Hemangioma infantil",
    datePublished: "2026-12-11",
    dateModified: "2026-12-11",
    readingMin: 3,
    relatedEspecialidad: "dermatologia-pediatrica",
    relatedPrompt: "¿Tu bebé tiene una mancha o bulto que apareció en los primeros meses de vida?",
    lead:
      "Un bebé presentaba un hemangioma infantil en el antebrazo derecho. Con una evaluación y un tratamiento dermatológico pediátrico adecuados, este es el cambio observado entre el 16 de septiembre y el 9 de diciembre.",
    sections: [
      {
        h: "El caso",
        p: [
          "Bebé con un hemangioma infantil en el antebrazo derecho: una lesión vascular, de color rojo-violáceo y en relieve, que afecta varios segmentos de la zona. Los hemangiomas infantiles son los tumores benignos más frecuentes en bebés."
        ]
      },
      {
        h: "16 de septiembre",
        img: {
          src: "/casos/hemangioma-antebrazo-antes.jpg",
          alt: "Hemangioma infantil en el antebrazo derecho de un bebé, 16 de septiembre",
          caption: "16 de septiembre."
        }
      },
      {
        h: "9 de diciembre",
        img: {
          src: "/casos/hemangioma-antebrazo-despues.jpg",
          alt: "Evolución del hemangioma infantil en el antebrazo, 9 de diciembre, tras evaluación y tratamiento dermatológico pediátrico",
          caption: "9 de diciembre. Los resultados pueden variar en cada paciente."
        }
      },
      {
        h: "La evolución",
        p: [
          "Con una evaluación oportuna y un tratamiento dermatológico pediátrico adecuado, el hemangioma muestra cambios en su aspecto entre ambas fechas. El tratamiento continúa, y se mantendrá hasta lograr su resolución total. Los hemangiomas infantiles siguen un curso propio, y el seguimiento médico permite ajustar el manejo según cómo evoluciona cada caso."
        ]
      }
    ],
    keyMessages: [
      "Los hemangiomas infantiles son los tumores benignos más frecuentes en bebés.",
      "Pueden afectar distintas zonas del cuerpo, incluidos los brazos, y también requieren evaluación dermatológica.",
      "El tratamiento se sostiene en el tiempo hasta lograr la resolución total del hemangioma.",
      "La dermatología pediátrica también forma parte de la consulta: no solo se atienden adultos."
    ],
    consentNote:
      "Caso publicado con el consentimiento informado de los padres o representante legal del bebé, para el uso médico y publicitario de estas imágenes. Los resultados pueden variar en cada paciente y no sustituyen una consulta médica.",
    cta: {
      title: "¿Tu bebé tiene una mancha o bulto que apareció en los primeros meses de vida?",
      text: "Una evaluación dermatológica pediátrica oportuna permite confirmar el diagnóstico y decidir si necesita tratamiento.",
      buttonLabel: "Agendar evaluación pediátrica"
    }
  },
  {
    slug: "relleno-de-labios-con-acido-hialuronico-vista-de-perfil",
    title: "Relleno de labios con ácido hialurónico, vista de perfil",
    cardTitle: "Relleno de labios, vista de perfil",
    cardExcerpt: "Resultado natural",
    excerpt:
      "Paciente que deseaba un relleno de labios natural, tratada con ácido hialurónico. Resultado visto de perfil.",
    seoTitle: "Relleno de Labios con Ácido Hialurónico | Caso Clínico en Machala",
    seoDescription:
      "Caso clínico de relleno de labios con ácido hialurónico, con un resultado natural visto de perfil, por la Dra. Karla Andrade en Machala.",
    category: "Medicina estética",
    diagnosis: "Deseo de relleno labial",
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    readingMin: 3,
    relatedEspecialidad: "medicina-estetica",
    relatedPrompt: "¿Te interesa un tratamiento estético con criterio médico?",
    lead:
      "Paciente que consultó porque deseaba un relleno de labios, buscando un resultado natural y proporcionado a sus rasgos. Se trató con ácido hialurónico.",
    sections: [
      {
        h: "Vista de perfil",
        compare: {
          antesSrc: "/casos/relleno-labios2-perfil-antes.jpg",
          antesAlt: "Labios antes del relleno con ácido hialurónico, vista de perfil",
          antesW: 800,
          antesH: 403,
          despuesSrc: "/casos/relleno-labios2-perfil-despues.jpg",
          despuesAlt: "Labios después del relleno con ácido hialurónico, vista de perfil, resultado natural",
          despuesW: 800,
          despuesH: 407,
          despuesLabel: "Después"
        }
      },
      {
        h: "El tratamiento",
        p: [
          "Se realizó un tratamiento de relleno labial con ácido hialurónico, respetando la proporción natural del rostro para lograr un resultado armónico."
        ]
      }
    ],
    keyMessages: [
      "Un buen relleno de labios no busca cambiar tus rasgos, sino realzarlos de forma natural y proporcionada."
    ],
    consentNote:
      "Caso publicado con el consentimiento informado y expreso de la paciente para el uso médico y publicitario de estas imágenes. Las fotografías fueron recortadas para no mostrar los ojos, sin alterar el resto de la imagen. Los resultados pueden variar en cada paciente y no sustituyen una consulta médica.",
    ctaLabel: "Agenda tu valoración"
  }
];

export const getCaso = (slug: string) => casos.find((c) => c.slug === slug);

/** Primera foto disponible de un caso (para tarjetas/miniaturas), sin alterar ni recortar la imagen original. */
export function getCasoThumb(c: ClinicalCase): { src: string; alt: string } | null {
  for (const s of c.sections) {
    if (s.compare) return { src: s.compare.despuesSrc, alt: s.compare.despuesAlt };
    if (s.img) return { src: s.img.src, alt: s.img.alt };
    if (s.images && s.images[0]) return { src: s.images[0].src, alt: s.images[0].alt };
  }
  return null;
}
