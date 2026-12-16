export interface EspSection {
  h?: string;
  p?: string[];
  list?: string[];
  /** Ancla para enlazar directamente a esta sección (p. ej. desde campañas publicitarias): #id */
  id?: string;
  /** Llamado a la acción propio de la sección, con su propio mensaje de WhatsApp. */
  cta?: { text: string; buttonLabel: string; message: string; location: string };
}
export interface EspFaq {
  q: string;
  a: string;
  /** Si es true, la pregunta aparece ya desplegada (usar solo con datos reales de interacción que lo justifiquen). */
  open?: boolean;
}
export interface Especialidad {
  slug: string;
  num: string;
  tier: "nucleo" | "amplitud";
  title: string;
  cardText: string;
  lead: string;
  seoTitle?: string;
  seoDescription?: string;
  sections: EspSection[];
  faqs: EspFaq[];
  /** Slugs de casos clínicos reales relacionados, para enlazar evidencia visual de resultados. */
  relatedCasos?: string[];
  /** Slugs de artículos del blog relacionados, para enlazar tratamientos disponibles con más detalle. */
  relatedArticles?: string[];
  /** CTA contextual que aparece después del bloque de preguntas frecuentes. */
  faqCta?: { text: string; buttonLabel: string; message: string; location: string };
}

export const especialidades: Especialidad[] = [
  {
    slug: "dermatologia-clinica",
    num: "01",
    tier: "nucleo",
    title: "Dermatología clínica",
    seoTitle: "Dermatología Clínica en Machala · Consulta Dermatológica",
    seoDescription:
      "Consulta con una dermatóloga en Machala, El Oro: diagnóstico y tratamiento de acné, rosácea, dermatitis, psoriasis y otras afecciones de la piel, con base científica.",
    cardText:
      "Diagnóstico y tratamiento de las enfermedades de la piel en adultos: acné, rosácea, dermatitis, psoriasis y más.",
    lead:
      "La consulta dermatológica es el punto de partida para cuidar tu piel con criterio médico. En el consultorio de la Dra. Andrade en Machala, se estudia, se diagnostica y se trata cada condición con un plan pensado para ti.",
    sections: [
      {
        p: [
          "La dermatología clínica se ocupa de las enfermedades de la piel, el cabello, las uñas y las mucosas. Muchas de estas condiciones son frecuentes y tienen tratamiento, pero requieren un diagnóstico preciso antes de indicar cualquier cosa: no toda mancha, granito o comezón es lo mismo.",
          "En la consulta, la Dra. Andrade escucha tu motivo, examina tu piel —con dermatoscopía cuando hace falta— y te explica en palabras claras qué tienes y qué opciones existen."
        ]
      },
      {
        h: "Motivos de consulta frecuentes",
        list: [
          "Acné y sus secuelas (manchas y cicatrices)",
          "Manchas y melasma",
          "Rosácea y enrojecimiento facial",
          "Dermatitis atópica, de contacto y piel sensible",
          "Psoriasis y otras enfermedades inflamatorias",
          "Verrugas, lunares y lesiones que cambian",
          "Enfermedades de las uñas y del cuero cabelludo"
        ]
      },
      {
        h: "Procedimientos en consultorio",
        p: [
          "Cuando el caso lo amerita, se realizan procedimientos ambulatorios menores como biopsias de piel, extirpación de lesiones benignas, crioterapia o electrocoagulación, con técnica cuidadosa y bajo anestesia local.",
          "Los casos que requieren cirugía mayor o manejo oncológico especializado se coordinan y derivan al servicio correspondiente, acompañando a cada paciente en el proceso."
        ]
      }
    ],
    faqs: [
      {
        q: "¿Cuándo debería ver a un dermatólogo?",
        a: "Cuando una condición de la piel no mejora, reaparece, te incomoda o te preocupa: acné persistente, manchas nuevas, comezón, caída de cabello o un lunar que cambió. No hace falta esperar a que empeore."
      },
      {
        q: "¿Qué llevo a la primera consulta?",
        a: "Una lista de los productos y medicamentos que usas, estudios previos si los tienes, y tus dudas anotadas. Si es por manchas o lunares, evita maquillaje en la zona el día de la cita."
      }
    ],
    relatedCasos: ["cicatriz-queloide-por-picadura-de-insecto"]
  },
  {
    slug: "dermatologia-pediatrica",
    num: "02",
    tier: "nucleo",
    title: "Dermatología pediátrica",
    seoTitle: "Dermatología Pediátrica en Machala · Piel de bebés y niños",
    seoDescription:
      "Dermatología infantil y pediátrica en Machala, El Oro, desde los primeros días de vida: dermatitis atópica, dermatitis del pañal, manchas de nacimiento y más.",
    cardText:
      "La piel del bebé y del niño necesita una mirada distinta. Atención dermatológica para niños desde los primeros días de vida.",
    lead:
      "La piel de los niños no es una versión pequeña de la del adulto: reacciona distinto y necesita criterios propios. La Dra. Andrade cuenta con formación específica en dermatología pediátrica.",
    sections: [
      {
        p: [
          "Desde la dermatitis del pañal hasta la dermatitis atópica, los angiomas, los hemangiomas o las manchas de nacimiento, las condiciones de la piel infantil tienen particularidades que conviene evaluar con una mirada entrenada.",
          "El objetivo es doble: tratar bien y acompañar a los padres con indicaciones claras, sin sobre‑tratar ni alarmar de más."
        ]
      },
      {
        h: "Formación específica",
        p: [
          "La Dra. Andrade realizó el Curso Anual Superior de Dermatología Pediátrica en el Hospital de Niños Ricardo Gutiérrez y una Diplomatura en Dermatología Quirúrgica Infantil en la Universidad de Buenos Aires (Hospital Elizalde), y es miembro de la sociedad de dermatología pediátrica."
        ]
      },
      {
        h: "Consultas frecuentes en niños",
        list: [
          "Dermatitis atópica y piel seca",
          "Dermatitis del pañal",
          "Manchas de nacimiento, angiomas y hemangiomas",
          "Verrugas y molusco contagioso",
          "Infecciones de la piel frecuentes en la infancia",
          "Acné del adolescente"
        ]
      }
    ],
    faqs: [
      {
        q: "¿La Dra. Andrade es dermatóloga pediatra?",
        a: "Es médica especialista en Dermatología (Universidad de Buenos Aires), con formación de posgrado específica en dermatología pediátrica e infantil: el Curso Anual Superior de Dermatología Pediátrica (Hospital de Niños Ricardo Gutiérrez) y una Diplomatura en Dermatología Quirúrgica Infantil (UBA, Hospital Elizalde). Atiende con regularidad a bebés, niños y adolescentes.",
        open: true
      },
      {
        q: "¿Desde qué edad se puede consultar?",
        a: "Desde los primeros días de vida. Muchas condiciones de la piel del recién nacido son normales y transitorias; una consulta ayuda a diferenciarlas de las que sí requieren tratamiento."
      },
      {
        q: "La dermatitis atópica de mi hijo vuelve siempre, ¿tiene solución?",
        a: "La dermatitis atópica es crónica y tiende a brotes, pero se controla muy bien con un plan de cuidado de la piel y tratamiento de los brotes. La mayoría de los niños mejora mucho con el manejo adecuado."
      }
    ],
    relatedCasos: ["hemangioma-infantil-en-el-antebrazo-evolucion", "hemangioma-infantil-evolucion-con-tratamiento"],
    relatedArticles: [
      "dermatitis-atopica-piel-sensible",
      "molusco-contagioso-en-ninos",
      "tina-capitis-en-ninos-hongo-en-el-cuero-cabelludo"
    ],
    faqCta: {
      text: "¿Tienes dudas sobre una condición de la piel de tu hijo?",
      buttonLabel: "Agendar consulta dermatológica infantil",
      message: "Hola%2C%20quisiera%20agendar%20una%20consulta%20dermatol%C3%B3gica%20infantil%20con%20la%20Dra.%20Karla%20Andrade",
      location: "pediatria_faq_cta"
    }
  },
  {
    slug: "cancer-de-piel-y-dermatoscopia",
    num: "03",
    tier: "nucleo",
    title: "Cáncer de piel y dermatoscopía",
    seoTitle: "Cáncer de piel y control de lunares en Machala · Dermatoscopía",
    seoDescription:
      "Detección precoz del cáncer de piel y control de lunares con dermatoscopía digital en Machala, El Oro, con la Dra. Karla Andrade, formada en dermatología oncológica.",
    cardText:
      "Control de lunares y detección temprana con dermatoscopía digital. Actuar a tiempo cambia el pronóstico.",
    lead:
      "El cáncer de piel detectado a tiempo es, en la gran mayoría de los casos, altamente tratable. La dermatoscopía permite mirar los lunares con detalle y decidir con criterio.",
    sections: [
      {
        p: [
          "La dermatoscopía es una técnica que amplía y examina los lunares y lesiones de la piel con luz especial, revelando estructuras que no se ven a simple vista. Es la herramienta central para diferenciar lo benigno de lo que merece un control o una biopsia.",
          "En Ecuador, con nuestra exposición solar, el control periódico de la piel es una medida de prevención sencilla y valiosa, sobre todo si tienes muchos lunares, antecedentes familiares o piel clara."
        ]
      },
      {
        h: "Cuándo consultar por un lunar",
        p: ["La regla del ABCDE ayuda a identificar señales de alerta:"],
        list: [
          "Asimetría: una mitad distinta de la otra",
          "Bordes irregulares o mal definidos",
          "Color desigual o varios colores",
          "Diámetro mayor a 6 mm",
          "Evolución: cambios en tamaño, forma o color, o que sangre o pique"
        ]
      },
      {
        h: "Experiencia institucional",
        p: [
          "La Dra. Andrade tiene formación en Dermatología Oncológica y participó en el diseño de un protocolo hospitalario de detección precoz de cáncer de piel. El estudio incluye la evaluación clínica, la dermatoscopía y, cuando corresponde, la biopsia diagnóstica; los casos que requieren cirugía oncológica se coordinan con los servicios especializados."
        ]
      }
    ],
    faqs: [
      {
        q: "¿Cada cuánto debo controlarme los lunares?",
        a: "Depende de tus factores de riesgo. Como referencia general, un control anual es razonable para la mayoría; si tienes muchos lunares o antecedentes, la Dra. Andrade te indicará la frecuencia adecuada."
      },
      {
        q: "¿La dermatoscopía duele?",
        a: "No. Es un examen indoloro: se apoya un dispositivo con luz sobre la piel para observar las lesiones. No requiere ninguna preparación."
      }
    ]
  },
  {
    slug: "tricologia-y-salud-capilar",
    num: "04",
    tier: "nucleo",
    title: "Tricología y salud capilar",
    seoTitle: "Tricóloga en Machala · Caída del cabello, PRP y trasplante capilar",
    seoDescription:
      "Diagnóstico y tratamiento integral de la caída del cabello en Machala, El Oro: tricoscopía, mesoterapia, PRP capilar y trasplante capilar FUE con la Dra. Karla Andrade.",
    cardText:
      "Caída del cabello y alopecias estudiadas a fondo, con tricoscopía y opciones que incluyen mesoterapia, PRP y trasplante capilar.",
    lead:
      "La caída del cabello tiene muchas causas, y tratarla bien empieza por identificar la correcta. La tricología es la rama de la dermatología dedicada al cabello y el cuero cabelludo, desde el diagnóstico hasta la recuperación de densidad capilar y, cuando corresponde, el trasplante.",
    sections: [
      {
        h: "Diagnóstico: por qué empieza con tricoscopía",
        p: [
          "No toda caída es la misma: la alopecia androgenética, el efluvio telógeno, la alopecia areata o las alopecias cicatriciales se ven parecidas para quien las sufre, pero requieren enfoques distintos. Por eso el estudio con tricoscopía —la dermatoscopía aplicada al cuero cabelludo— es clave: permite ver de cerca el folículo y el patrón de la caída antes de indicar cualquier tratamiento.",
          "A partir del diagnóstico se define un plan, que puede incluir tratamientos médicos, procedimientos en consultorio y, en casos seleccionados, el trasplante capilar."
        ]
      },
      {
        h: "Alopecia masculina y femenina: qué se estudia y se trata",
        list: [
          "Caída difusa reciente (efluvio telógeno)",
          "Alopecia androgenética en hombres y mujeres",
          "Alopecia areata",
          "Alopecias cicatriciales y enfermedades del cuero cabelludo",
          "Salud capilar general y prevención"
        ]
      },
      {
        h: "Tratamientos médicos supervisados",
        p: [
          "Según el diagnóstico, el plan puede incluir distintas herramientas, siempre bajo indicación y seguimiento médico:"
        ],
        list: [
          "Minoxidil, tópico u oral, que estimula el folículo y puede prolongar su fase de crecimiento",
          "Finasterida y dutasterida, que actúan sobre la vía hormonal de la DHT en la alopecia androgenética",
          "Mesoterapia capilar, como apoyo dentro de un plan de tratamiento, en los casos donde la evaluación la considera útil",
          "Plasma rico en plaquetas (PRP), también como apoyo dentro de un plan más amplio"
        ]
      },
      {
        h: "Recuperación de densidad capilar",
        p: [
          "Cuando el diagnóstico lo justifica, estas herramientas se combinan en un plan de seguimiento pensado para mejorar la densidad y cobertura del cabello existente, con controles periódicos para ajustar el tratamiento según la evolución de cada paciente."
        ]
      },
      {
        h: "Trasplante capilar",
        id: "trasplante-capilar",
        p: [
          "En los casos que lo indican, la Dra. Andrade realiza el trasplante capilar con técnica FUE junto con su equipo, en el mismo consultorio donde atiende sus consultas dermatológicas. Cuenta con un máster en trasplante capilar y una diplomatura en tricología.",
          "La indicación siempre parte de un diagnóstico correcto: el trasplante capilar está pensado para la alopecia androgenética y tiene sentido cuando la pérdida de densidad ya es significativa, los tratamientos médicos no bastan para el objetivo del paciente, o se busca restaurar una zona que perdió folículos de forma permanente. Consiste en redistribuir folículos de una zona donante —genéticamente menos sensible a la caída— hacia las zonas con menos densidad.",
          "Antes de indicarlo, la valoración incluye evaluar con detalle la zona donante, no solo la zona a cubrir: no toda persona con alopecia androgenética tiene suficiente cabello estable para trasladar. El trasplante traslada folículos existentes, pero no detiene la alopecia en el resto del cuero cabelludo, por lo que en muchos casos se recomienda mantener tratamiento médico antes y después del procedimiento, con seguimiento médico postoperatorio.",
          "El trasplante capilar puede dar resultados muy naturales cuando se indica en el caso correcto, pero tiene límites: depende de la cantidad de folículos disponibles en la zona donante, no da una densidad idéntica a la previa a la alopecia, y el resultado final tarda varios meses en verse, porque el cabello trasplantado sigue su propio ciclo de crecimiento."
        ],
        cta: {
          text: "Si estás evaluando un trasplante capilar, el primer paso es una valoración con tricoscopía para confirmar si eres candidato y revisar tu zona donante.",
          buttonLabel: "Solicitar valoración para trasplante capilar",
          message: "Hola%2C%20quisiera%20solicitar%20una%20valoraci%C3%B3n%20para%20trasplante%20capilar%20con%20la%20Dra.%20Karla%20Andrade",
          location: "especialidad_trasplante_capilar"
        }
      }
    ],
    faqs: [
      {
        q: "Se me cae mucho el cabello, ¿es normal?",
        a: "Perder alrededor de 100 cabellos al día es normal. Si notas más caída de lo habitual, zonas menos pobladas o cambios en el cuero cabelludo, vale la pena estudiarlo para encontrar la causa.",
        open: true
      },
      {
        q: "¿Todos los casos necesitan trasplante?",
        a: "No. Muchos tipos de caída responden a tratamiento médico. El trasplante se reserva para casos específicos y siempre después de un diagnóstico preciso.",
        open: true
      },
      {
        q: "¿Cómo sé si soy candidato a un trasplante capilar?",
        a: "Eso lo define una valoración con tricoscopía, que permite ver el grado de miniaturización en la zona a tratar y en la posible zona donante. No se puede saber por una foto ni por internet."
      },
      {
        q: "¿Dónde se realiza el trasplante capilar?",
        a: "En el mismo consultorio donde la Dra. Andrade atiende sus consultas dermatológicas, junto con su equipo."
      },
      {
        q: "¿El PRP o la mesoterapia capilar reemplazan al trasplante?",
        a: "No. Son herramientas distintas, con objetivos distintos: buscan mejorar la salud del folículo existente, mientras que el trasplante redistribuye folículos. Cuál se indica, y si se combinan, depende del diagnóstico de cada caso."
      }
    ],
    relatedCasos: ["recuperacion-densidad-capilar", "trasplante-capilar-evolucion-a-5-anos"],
    relatedArticles: [
      "prp-capilar-tratamiento-cientifico-o-moda",
      "mesoterapia-capilar-que-es-y-que-dice-la-evidencia",
      "que-tratamiento-capilar-necesito-segun-mi-alopecia"
    ],
    faqCta: {
      text: "¿Quieres una valoración para saber qué opción es la indicada en tu caso?",
      buttonLabel: "Agendar valoración capilar",
      message: "Hola%2C%20quisiera%20agendar%20una%20valoraci%C3%B3n%20por%20ca%C3%ADda%20del%20cabello%20con%20la%20Dra.%20Karla%20Andrade",
      location: "tricologia_faq_cta"
    }
  },
  {
    slug: "medicina-estetica",
    num: "05",
    tier: "amplitud",
    title: "Medicina estética con criterio dermatológico",
    seoTitle: "Dermatología Estética en Machala · Medicina Estética",
    seoDescription:
      "Medicina estética indicada y realizada por una dermatóloga en Machala, El Oro: toxina, rellenos, bioestimuladores y láser, con resultados naturales y base médica.",
    cardText:
      "Toxina, rellenos, bioestimuladores y láser, indicados por una dermatóloga y pensados para verse natural.",
    lead:
      "La medicina estética, cuando la indica y realiza una dermatóloga en Machala, parte de un principio simple: conocer la piel a fondo antes de intervenirla. El objetivo es realzar, nunca transformar en algo artificial.",
    sections: [
      {
        p: [
          "Una dermatóloga entiende la piel en profundidad: su estructura, su envejecimiento, sus reacciones. Esa base cambia la forma de abordar un procedimiento estético, porque cada indicación nace de un diagnóstico, no de un catálogo.",
          "El enfoque es de resultados naturales y seguros: menos es más, y cada procedimiento se explica con sus alcances y sus límites reales."
        ]
      },
      {
        h: "Procedimientos",
        list: [
          "Toxina botulínica para líneas de expresión",
          "Rellenos con ácido hialurónico",
          "Bioestimuladores de colágeno",
          "Tratamientos con láser",
          "Protocolos para manchas, textura y calidad de la piel"
        ]
      },
      {
        h: "Con criterio médico",
        p: [
          "Antes de cualquier procedimiento estético se evalúa tu piel y tus expectativas. Si hay una condición médica de base —por ejemplo melasma o rosácea— se trata primero. Un buen resultado estético empieza por una piel sana."
        ]
      }
    ],
    faqs: [
      {
        q: "¿Los resultados se ven naturales?",
        a: "Ese es justamente el objetivo. La propuesta es siempre de armonía y naturalidad, ajustada a cada rostro, evitando el exceso."
      },
      {
        q: "¿Es seguro?",
        a: "Todo procedimiento médico tiene indicaciones y precauciones. Realizarlo con una dermatóloga, tras una evaluación de tu piel, es la forma más segura de abordarlo."
      }
    ]
  },
  {
    slug: "medicina-funcional",
    num: "06",
    tier: "amplitud",
    title: "Medicina funcional para piel y cabello",
    cardText:
      "Un abordaje integral de la nutrición, los hábitos y el equilibrio que influyen en tu piel y tu cabello.",
    lead:
      "La piel y el cabello reflejan lo que ocurre en el resto del cuerpo. La medicina funcional aporta una mirada integral que acompaña —nunca reemplaza— al tratamiento dermatológico.",
    sections: [
      {
        p: [
          "Factores como la alimentación, el sueño, el estrés y el equilibrio hormonal influyen en condiciones como el acné, el melasma, la caída del cabello o la piel inflamada. Mirarlos como parte del cuadro puede ayudar a que los tratamientos funcionen mejor y los resultados se sostengan.",
          "Este enfoque se plantea como complemento del abordaje dermatológico convencional y basado en evidencia, con indicaciones prudentes y personalizadas."
        ]
      },
      {
        h: "En qué puede acompañar",
        list: [
          "Hábitos de nutrición orientados a la salud de la piel y el cabello",
          "Manejo de factores de estilo de vida que impactan la piel",
          "Acompañamiento del componente hormonal en cuadros como el acné o el melasma",
          "Enfoque integral en condiciones inflamatorias crónicas"
        ]
      }
    ],
    faqs: [
      {
        q: "¿La medicina funcional reemplaza al tratamiento dermatológico?",
        a: "No. Es un complemento. El tratamiento de una enfermedad de la piel sigue las pautas de la dermatología basada en evidencia; el enfoque funcional suma en los hábitos y factores que influyen en el cuadro."
      }
    ]
  }
];

export const getEspecialidad = (slug: string) =>
  especialidades.find((e) => e.slug === slug);
