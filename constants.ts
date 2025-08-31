export const CAREER_OPTIONS: string[] = [
    "Tecnología Médica",
    "Psicología",
    "Medicina Veterinaria",
    "Kinesiología",
    "Derecho",
    "Medicina",
    "Nutrición y Dietética",
    "Fonoaudiología",
    "Contador Auditor",
    "Ingeniería Comercial"
];

export const LANDSCAPE_OPTIONS: string[] = [
    "Parque Nacional Conguillío y el volcán Llaima",
    "Volcán Villarrica y el lago Villarrica",
    "Parque Nacional Huerquehue",
    "Reserva Nacional Malalcahuello-Nalcas",
    "Saltos del Laja",
    "Lago Colico",
    "Parque Nacional Nahuelbuta",
    "Lago Icalma",
    "Salto del Huilo Huilo",
    "Lago Budi"
];

export const ARAUCANIA_FLORA_FAUNA: string = "Incorpora flora y fauna nativa de la Araucanía: Araucaria araucana, Roble, Coigüe, Raulí, Lenga, Quila, Murtilla, Maqui, Calafate, Pudú, Monito del monte, Zorro culpeo, Zorro chilla, Guiña, Carpintero negro, Chucao, Huet-huet, Cisne de cuello negro, Bandurria y Ranita de Darwin. Elige al menos 3 de estos elementos para incluir en el paisaje, de manera que complementen la interacción del personaje.";

export const BASE_STYLE_PROMPT: string = `Crea una ilustración vectorial 'full-bleed' que ocupe el 100% del lienzo sin márgenes. El estilo es una síntesis de abstracción geométrica, combinando formas limpias (círculos, arcos, rectángulos) con curvas suaves y orgánicas. La composición debe ser densa y compleja, con elementos superpuestos para crear profundidad.

Paleta de colores: Usa exclusivamente colores planos, vibrantes y contrastados. La paleta debe mezclar tonos cálidos (rojos, naranjas, amarillos) con tonos fríos (azules, verdes) y acentos de colores neutros como rosa pálido o beige. El negro se usa para formas sólidas y para las líneas de contorno.

Líneas y detalles: Todos los campos de color deben estar separados por líneas de contorno negras, delgadas y consistentes. No debe haber degradados, sombras, transparencias o reflejos.

Reglas estrictas:
1. La geometría debe definir la forma de los objetos, no ser un relleno texturizado; evita el uso de tramas o patrones (como puntos o rayas) a menos que sean un atributo clave de un objeto específico (ej. una camisa).
2. Es ABSOLUTAMENTE PROHIBIDO que la ilustración final contenga cualquier tipo de texto, letras, números, símbolos, logotipos o cualquier forma de tipografía. La imagen debe ser puramente gráfica.
3. La representación de la carrera debe ocupar entre un 30% y un 50% de la imagen.`;

export const ASPECT_RATIO_OPTIONS = [
    { label: 'Cuadrado (1080x1080)', value: '1:1' },
    { label: 'Vertical (1080x1920)', value: '9:16' },
    { label: 'Retrato (1080x1440)', value: '3:4' }
] as const;

export type AspectRatio = typeof ASPECT_RATIO_OPTIONS[number]['value'];