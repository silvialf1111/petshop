/* ============================================================
   Huellitas Peru - script unico
   1) DATOS      (catalogo, planes, blog, envios)
   2) API        (puente al backend Node + MySQL)
   3) TIENDA     (render, carrito, checkout)
   ============================================================ */

/* ============================================================
   Huellitas Peru — Datos de la tienda
   Edita SOLO este archivo para cambiar precios, productos,
   textos del blog, planes y datos de contacto.
   ============================================================ */

const CONFIG = {
  tienda: "Huellitas Perú",
  claim: "Todo para tu mascota, a la puerta de tu casa",
  moneda: "S/",
  whatsapp: "51999888777",          // <-- tu número, formato internacional sin +
  email: "hola@huellitasperu.pe",
  instagram: "@huellitasperu",
  envioGratisDesde: 150,            // S/ — envío gratis a partir de este subtotal
};

/* ---------- Zonas y tarifas de envío a nivel nacional ---------- */
const ENVIOS = {
  lima:   { nombre: "Lima Metropolitana y Callao", precio: 12.90, dias: "24 a 48 horas" },
  costa:  { nombre: "Costa (provincias)",          precio: 18.90, dias: "2 a 4 días hábiles" },
  sierra: { nombre: "Sierra",                      precio: 24.90, dias: "3 a 6 días hábiles" },
  selva:  { nombre: "Selva",                       precio: 29.90, dias: "4 a 7 días hábiles" }
};

const DEPARTAMENTOS = [
  { nombre: "Lima",          zona: "lima"   },
  { nombre: "Callao",        zona: "lima"   },
  { nombre: "Áncash",        zona: "costa"  },
  { nombre: "Arequipa",      zona: "costa"  },
  { nombre: "Ica",           zona: "costa"  },
  { nombre: "La Libertad",   zona: "costa"  },
  { nombre: "Lambayeque",    zona: "costa"  },
  { nombre: "Moquegua",      zona: "costa"  },
  { nombre: "Piura",         zona: "costa"  },
  { nombre: "Tacna",         zona: "costa"  },
  { nombre: "Tumbes",        zona: "costa"  },
  { nombre: "Apurímac",      zona: "sierra" },
  { nombre: "Ayacucho",      zona: "sierra" },
  { nombre: "Cajamarca",     zona: "sierra" },
  { nombre: "Cusco",         zona: "sierra" },
  { nombre: "Huancavelica",  zona: "sierra" },
  { nombre: "Huánuco",       zona: "sierra" },
  { nombre: "Junín",         zona: "sierra" },
  { nombre: "Pasco",         zona: "sierra" },
  { nombre: "Puno",          zona: "sierra" },
  { nombre: "Amazonas",      zona: "selva"  },
  { nombre: "Loreto",        zona: "selva"  },
  { nombre: "Madre de Dios", zona: "selva"  },
  { nombre: "San Martín",    zona: "selva"  },
  { nombre: "Ucayali",       zona: "selva"  }
];

/* ---------- Categorías ---------- */
const CATEGORIAS = [
  { id: "todos",      nombre: "Todos",      icono: "🐾" },
  { id: "perros",     nombre: "Perros",     icono: "🐶" },
  { id: "gatos",      nombre: "Gatos",      icono: "🐱" },
  { id: "juguetes",   nombre: "Juguetes",   icono: "🎾" },
  { id: "accesorios", nombre: "Accesorios", icono: "🦴" },
  { id: "higiene",    nombre: "Higiene",    icono: "🧴" }
];

/* ---------- Catálogo: 10 productos ----------
   img  -> deja la foto en esa ruta exacta y aparece automáticamente
   clip -> (opcional) video corto tuyo recomendando ESE producto
------------------------------------------------ */
const PRODUCTOS = [
  {
    id: "p01",
    nombre: "Alimento Premium Perro Adulto 15 kg",
    marca: "NutriCan Gold",
    categoria: "perros",
    precio: 189.90,
    antes: 219.90,
    badge: "Más vendido",
    rating: 4.8,
    reviews: 214,
    stock: 32,
    img: "media/products/01-alimento-perro-adulto.jpg",
    clip: "media/video/clip-01.mp4",
    resumen: "Croqueta con pollo real, sin colorantes ni saborizantes artificiales.",
    descripcion: "Fórmula completa para perros adultos de raza mediana y grande. Su primer ingrediente es pollo deshidratado (no harinas genéricas), con un 26 % de proteína y niveles controlados de grasa para mantener el peso ideal. Incluye glucosamina y condroitina para las articulaciones, y pulpa de remolacha que mejora la consistencia de las heces desde la primera semana.",
    specs: [
      "Proteína 26 % · Grasa 14 % · Fibra 3.5 %",
      "Con glucosamina, condroitina y omega 3-6",
      "Croqueta mediana, apta desde los 12 meses",
      "Rinde aprox. 45 días en un perro de 20 kg"
    ],
    recomendacion: {
      titulo: "Cómo hacer el cambio sin malestar estomacal",
      texto: "Nunca cambies el alimento de golpe. Durante 7 días mezcla: días 1-2 un 25 % del nuevo, días 3-4 un 50 %, días 5-6 un 75 %, y recién el día 7 el 100 %. Guarda el saco cerrado en un envase hermético y en lugar fresco: la grasa de la croqueta se oxida con la luz y el calor, y ese es el motivo número uno por el que un perro deja de comer un alimento que antes le encantaba."
    }
  },
  {
    id: "p02",
    nombre: "Alimento Gato Esterilizado 3 kg",
    marca: "FelizGato Sterile",
    categoria: "gatos",
    precio: 89.90,
    antes: 104.90,
    badge: "",
    rating: 4.7,
    reviews: 156,
    stock: 48,
    img: "media/products/02-alimento-gato-esterilizado.jpg",
    clip: "",
    resumen: "Bajo en grasa y con control de pH urinario para gatos castrados.",
    descripcion: "Después de la esterilización el gato baja hasta un 30 % su gasto energético y gana peso con la misma ración de siempre. Esta fórmula reduce la grasa y sube la fibra para dar saciedad, e incorpora L-carnitina para movilizar grasa. El control de minerales mantiene el pH urinario entre 6.2 y 6.4, el rango que previene la formación de cristales de estruvita.",
    specs: [
      "Proteína 34 % · Grasa 11 % · Fibra 6 %",
      "Con L-carnitina y control de pH urinario",
      "Croqueta pequeña, apta desde los 12 meses",
      "Sin colorantes ni conservantes artificiales"
    ],
    recomendacion: {
      titulo: "El error más común: dejar el plato lleno todo el día",
      texto: "El gato esterilizado no autorregula bien la ración. Pesa la porción diaria en una taza medidora y repártela en 3 o 4 tomas pequeñas. Y algo que casi nadie hace: separa el agua del plato de comida por lo menos un metro. En estado salvaje el gato jamás bebe junto a su presa, y ese instinto sigue intacto — al alejar el bebedero, muchos gatos duplican lo que toman al día."
    }
  },
  {
    id: "p03",
    nombre: "Snacks Dentales para Perro — Pack 30",
    marca: "DentaBone",
    categoria: "perros",
    precio: 34.90,
    antes: 0,
    badge: "",
    rating: 4.6,
    reviews: 98,
    stock: 75,
    img: "media/products/03-snacks-dentales.jpg",
    clip: "",
    resumen: "Textura en X que raspa el sarro hasta la línea de la encía.",
    descripcion: "Barritas masticables de textura porosa y forma en X, diseñadas para que el perro tenga que trabajarlas con las muelas. Ese roce mecánico arrastra la placa antes de que se mineralice. Llevan hexametafosfato de sodio, que secuestra el calcio de la saliva y retrasa la formación de sarro nuevo. Sin azúcar añadido.",
    specs: [
      "30 unidades · tamaño mediano (10 a 25 kg)",
      "Con hexametafosfato de sodio y menta",
      "Solo 78 kcal por unidad",
      "Sin azúcar, sin gluten"
    ],
    recomendacion: {
      titulo: "Uno al día, siempre a la misma hora",
      texto: "El sarro empieza a mineralizarse a las 48-72 horas de formarse la placa: por eso un snack dental sirve solo si es diario, no cuando te acuerdas. Dáselo después de la comida de la noche y descuéntalo de su ración, porque son calorías reales. Y ojo: si ya ves una línea marrón dura pegada al diente, esto no la va a quitar; eso necesita profilaxis con el veterinario, y recién después el snack mantiene el resultado."
    }
  },
  {
    id: "p04",
    nombre: "Arena Sanitaria Aglomerante 10 kg",
    marca: "PuroGato",
    categoria: "gatos",
    precio: 45.90,
    antes: 0,
    badge: "",
    rating: 4.5,
    reviews: 187,
    stock: 60,
    img: "media/products/04-arena-sanitaria.jpg",
    clip: "",
    resumen: "Bentonita natural que forma bloque firme y no se desarma al retirar.",
    descripcion: "Arena de bentonita sódica de grano fino que encapsula el líquido en segundos y forma un bloque compacto que sale entero con la pala. Control de olor por absorción física, sin perfume fuerte: los aromas intensos son una causa habitual de rechazo de la bandeja. Baja generación de polvo al servir.",
    specs: [
      "10 kg · bentonita sódica natural",
      "Aglomeración en menos de 60 segundos",
      "Sin perfume · bajo polvo",
      "Rinde 3 a 4 semanas con un gato"
    ],
    recomendacion: {
      titulo: "La regla del n+1 (y la altura correcta)",
      texto: "La cantidad de bandejas debe ser el número de gatos más una, y ninguna al lado de la otra: repartidas por la casa. Llena con 5 a 7 cm de arena — menos que eso y el gato no puede enterrar, que es justo lo que lo hace sentir seguro. Retira los bloques una o dos veces al día y cambia todo el contenido cada 3 o 4 semanas. Si tu gato empezó a orinar fuera de la caja, casi siempre el problema es la bandeja, no el gato."
    }
  },
  {
    id: "p05",
    nombre: "Rascador Torre 3 Niveles con Cueva",
    marca: "GatoLoft",
    categoria: "gatos",
    precio: 219.00,
    antes: 269.00,
    badge: "Nuevo",
    rating: 4.9,
    reviews: 64,
    stock: 14,
    img: "media/products/05-rascador-torre.jpg",
    clip: "media/video/clip-05.mp4",
    resumen: "1.10 m de altura, postes de sisal natural y base antivuelco.",
    descripcion: "Torre de tres niveles con cueva cerrada, plataforma mirador y dos postes forrados en sisal natural enrollado a presión (no pegado, así no se deshilacha al primer mes). La base ancha de MDF de 15 mm evita el balanceo cuando el gato salta. Tela de felpa suave lavable a mano.",
    specs: [
      "Altura 110 cm · base 50 × 50 cm",
      "Postes de sisal natural de 9 cm de diámetro",
      "Cueva, hamaca superior y juguete colgante",
      "Soporta hasta 12 kg · armado en 20 minutos"
    ],
    recomendacion: {
      titulo: "Dónde ponerlo para que sí lo use",
      texto: "Un rascador arrinconado en el cuarto de servicio no se usa nunca. El gato rasca para marcar territorio a la vista de todos, así que ubícalo en la sala, cerca de donde duerme o del lugar que ya está arañando. Si tienes ventana, mejor pegado a ella: sumas mirador. Un truco de arranque — frota un poco de hierba gatera en el poste bajo durante los primeros tres días y levántalo a la torre cada vez que arañe el sillón."
    }
  },
  {
    id: "p06",
    nombre: "Cama Ortopédica Antiestrés 80 cm",
    marca: "SueñoPet",
    categoria: "accesorios",
    precio: 149.00,
    antes: 179.00,
    badge: "",
    rating: 4.8,
    reviews: 132,
    stock: 27,
    img: "media/products/06-cama-ortopedica.jpg",
    clip: "",
    resumen: "Base de espuma de alta densidad y borde elevado tipo nido.",
    descripcion: "Cama con base de espuma viscoelástica de 8 cm que distribuye el peso y alivia la presión en caderas y codos — pensada para perros mayores, razas grandes o con displasia. El borde elevado funciona como apoyo de cabeza y da la sensación de refugio que baja la ansiedad. Funda exterior desmontable con cierre y base antideslizante.",
    specs: [
      "80 × 65 cm · para mascotas de hasta 25 kg",
      "Espuma viscoelástica de 8 cm de alta densidad",
      "Funda desmontable, lavable en máquina",
      "Base antideslizante · relleno hipoalergénico"
    ],
    recomendacion: {
      titulo: "Señales de que tu perro ya necesitaba una cama ortopédica",
      texto: "Si le cuesta levantarse después de la siesta, si duda antes de subir al sofá o si escoge el piso frío en vez de su cama de siempre, hay dolor articular de fondo. Coloca la cama en un rincón sin corriente de aire y contra una pared: el perro descansa más profundo cuando no tiene la espalda expuesta. Airea la funda al sol una vez por semana y lávala al mes, no más seguido, o el relleno pierde densidad."
    }
  },
  {
    id: "p07",
    nombre: "Pelota Interactiva Dispensadora de Premios",
    marca: "PlayPaw",
    categoria: "juguetes",
    precio: 39.90,
    antes: 0,
    badge: "",
    rating: 4.4,
    reviews: 89,
    stock: 90,
    img: "media/products/07-pelota-dispensadora.jpg",
    clip: "",
    resumen: "Caucho natural resistente con dificultad regulable.",
    descripcion: "Pelota de caucho natural atóxico con abertura ajustable: giras el anillo y decides si los premios salen fácil o cuesta trabajo. Al rodar de forma impredecible obliga a resolver un problema, no solo a perseguir. Resiste mordidas fuertes y va al lavavajillas.",
    specs: [
      "Diámetro 8 cm · caucho natural atóxico",
      "Dificultad regulable en 3 niveles",
      "Apta para croqueta seca y snacks pequeños",
      "Lavable en lavavajillas · flota en agua"
    ],
    recomendacion: {
      titulo: "15 minutos de esto cansan más que una hora de correa",
      texto: "El trabajo mental agota a un perro mucho más rápido que el ejercicio físico. Empieza en el nivel más fácil los primeros días: si al inicio le cuesta demasiado, se frustra y abandona el juguete para siempre. Úsalo sobre todo antes de dejarlo solo en casa — un perro que acaba de resolver un reto se echa a dormir, y ahí se cortan de raíz los ladridos por ansiedad de separación."
    }
  },
  {
    id: "p08",
    nombre: "Kit Collar + Correa Reflectiva",
    marca: "SafeWalk",
    categoria: "accesorios",
    precio: 59.90,
    antes: 74.90,
    badge: "Combo",
    rating: 4.7,
    reviews: 121,
    stock: 55,
    img: "media/products/08-kit-collar-correa.jpg",
    clip: "",
    resumen: "Nylon acolchado con costura reflectiva visible a 150 m.",
    descripcion: "Collar acolchado con neopreno interior que evita el roce en el cuello y correa de 1.5 m con mango también acolchado. Ambos llevan hilo reflectivo cosido en todo el largo, visible a 150 metros con las luces de un auto. Hebilla de liberación rápida y anilla en D soldada, no doblada.",
    specs: [
      "Collar regulable 35 a 55 cm · ancho 2.5 cm",
      "Correa de 1.5 m con mango acolchado",
      "Costura reflectiva en todo el largo",
      "Hebilla de seguridad y anilla en D soldada"
    ],
    recomendacion: {
      titulo: "La regla de los dos dedos",
      texto: "Un collar bien ajustado deja pasar exactamente dos dedos entre la cinta y el cuello: más suelto se zafa de un tirón, más ajustado roza. Revísalo cada mes, sobre todo en cachorros. Para pasear de noche, camina con tu perro del lado de la vereda, nunca del lado de la pista. Y si tu perro jala mucho, el collar no es la solución: pásate a un arnés antitirón y cuida su tráquea."
    }
  },
  {
    id: "p09",
    nombre: "Shampoo Hipoalergénico de Avena 500 ml",
    marca: "PielSana",
    categoria: "higiene",
    precio: 42.90,
    antes: 0,
    badge: "",
    rating: 4.6,
    reviews: 143,
    stock: 68,
    img: "media/products/09-shampoo-avena.jpg",
    clip: "",
    resumen: "pH neutro para mascotas, con avena coloidal y aloe vera.",
    descripcion: "Fórmula sin jabón, sin sulfatos y sin perfume fuerte, con avena coloidal que calma la picazón y aloe vera que rehidrata la piel irritada. Respeta el pH 7.0 de la piel de perros y gatos, muy distinto al pH 5.5 humano, y por eso el shampoo de persona reseca y provoca caspa. Apto para pieles atópicas y cachorros desde las 12 semanas.",
    specs: [
      "500 ml · pH neutro para mascotas",
      "Avena coloidal, aloe vera y pantenol",
      "Sin sulfatos, sin parabenos, sin perfume",
      "Perros y gatos desde las 12 semanas"
    ],
    recomendacion: {
      titulo: "Bañarlo menos es cuidarlo mejor",
      texto: "Un perro sano se baña cada 3 o 4 semanas, no cada fin de semana: el exceso arrastra el manto graso que lo protege y termina causando el mismo mal olor que querías quitar. Moja bien hasta la piel, diluye el shampoo en un vaso con agua antes de aplicarlo — rinde el doble y se enjuaga completo — y dedica el doble de tiempo al enjuague que al enjabonado. Restos de producto en el pelaje son la causa silenciosa de la mayoría de las dermatitis."
    }
  },
  {
    id: "p10",
    nombre: "Fuente de Agua Automática 2.4 L",
    marca: "AquaPet",
    categoria: "accesorios",
    precio: 129.00,
    antes: 159.00,
    badge: "Recomendado",
    rating: 4.8,
    reviews: 176,
    stock: 22,
    img: "media/products/10-fuente-agua.jpg",
    clip: "media/video/clip-10.mp4",
    resumen: "Agua en movimiento y filtro de carbón: los gatos beben hasta el doble.",
    descripcion: "Fuente con bomba silenciosa (menos de 30 dB) que mantiene el agua circulando y oxigenada, y filtro de carbón activado con algodón que retiene pelo, restos de comida y cloro. El agua quieta se estanca y el gato la rechaza por instinto; con movimiento constante el consumo sube de forma notoria, que es la mejor prevención de problemas renales y urinarios.",
    specs: [
      "Capacidad 2.4 L · bomba silenciosa < 30 dB",
      "Filtro de carbón activado reemplazable",
      "Tres modos de flujo · corte por nivel bajo",
      "Desarmable y lavable · cable USB de 1.5 m"
    ],
    recomendacion: {
      titulo: "El mantenimiento que casi todos olvidan",
      texto: "Lava el recipiente cada 3 o 4 días con esponja suave y sin detergente perfumado, y cambia el filtro cada 3 o 4 semanas. Lo que más falla es la bomba: sácala cada 15 días y limpia el rotor con un hisopo, porque el pelo se enreda ahí y la deja ruidosa. Déjala enchufada siempre — un gato que oye la bomba arrancar de golpe le agarra desconfianza. Y no retires el bebedero de siempre hasta que veas que ya la usa con normalidad."
    }
  }
];

/* ---------- Planes de suscripción ---------- */
const PLANES = [
  {
    id: "s01",
    nombre: "Plan Básico",
    precio: 79.00,
    frecuencia: "al mes",
    descuento: 0.10,
    destacado: false,
    ideal: "Ideal para una mascota pequeña",
    beneficios: [
      "10 % de descuento en todo el catálogo",
      "Envío gratis a nivel nacional",
      "1 caja sorpresa al mes (snack + juguete)",
      "Cancela cuando quieras, sin penalidad"
    ]
  },
  {
    id: "s02",
    nombre: "Plan Full",
    precio: 149.00,
    frecuencia: "al mes",
    descuento: 0.15,
    destacado: true,
    ideal: "El más elegido — una o dos mascotas",
    beneficios: [
      "15 % de descuento en todo el catálogo",
      "Envío gratis y prioritario a nivel nacional",
      "Caja sorpresa premium cada mes",
      "Reposición automática de alimento en la fecha que elijas",
      "1 consulta veterinaria online al mes"
    ]
  },
  {
    id: "s03",
    nombre: "Plan Premium",
    precio: 229.00,
    frecuencia: "al mes",
    descuento: 0.20,
    destacado: false,
    ideal: "Para hogares con varias mascotas",
    beneficios: [
      "20 % de descuento en todo el catálogo",
      "Envío gratis y prioritario a nivel nacional",
      "2 cajas sorpresa premium al mes",
      "Reposición automática de alimento y arena",
      "Consultas veterinarias online ilimitadas",
      "Baño y peluquería a domicilio 1 vez al mes (Lima)"
    ]
  }
];

/* ---------- Mini-blog de mascotas ---------- */
const ARTICULOS = [
  {
    id: "b01",
    titulo: "Cuánto debe comer realmente tu perro",
    categoria: "Nutrición",
    lectura: "4 min",
    img: "media/blog/blog-01.jpg",
    extracto: "La tabla del saco es un punto de partida, no una sentencia. Te explico cómo ajustar la ración mirando el cuerpo de tu perro y no la balanza.",
    cuerpo: "La cantidad que dice el empaque asume un perro adulto, sano, esterilizado y con actividad media. Si el tuyo se sale de ese molde, esa cifra te va a sobrar o faltar. El método confiable es el score corporal: párate sobre tu perro y mírale la cintura desde arriba, debe marcarse. Luego pásale la mano por el costado: tienes que sentir las costillas con una presión suave, como sientes los nudillos de tu propia mano con la palma abierta. Si tienes que hundir los dedos, sobra peso. Si las cuentas sin tocar carne, falta. Ajusta un 10 % arriba o abajo y vuelve a evaluar en dos semanas: el peso se corrige lento, y ahí está justamente la clave."
  },
  {
    id: "b02",
    titulo: "Tu gato no te ignora: así funciona su lenguaje",
    categoria: "Comportamiento",
    lectura: "5 min",
    img: "media/blog/blog-02.jpg",
    extracto: "El parpadeo lento, la cola en signo de interrogación y por qué te amasa con las patas. Tres señales que casi todos leemos al revés.",
    cuerpo: "El parpadeo lento es literalmente un gesto de confianza: cerrar los ojos frente a alguien significa que no lo considera una amenaza. Devuélveselo y estarás respondiendo en su idioma. La cola levantada con la punta curva es un saludo abierto; si viene erizada como cepillo, hay miedo, no rabia. Y el amasado con las patitas es una conducta de cachorro asociada a comodidad y seguridad: te está tratando como a su madre. Lo que sí conviene aprender a leer es la cola que golpea el piso y las orejas hacia atrás, un aviso de que ya fue suficiente caricia. Respetarlo es la diferencia entre un gato que se acerca solo y uno que te esquiva."
  },
  {
    id: "b03",
    titulo: "Botiquín básico para tu mascota en casa",
    categoria: "Salud",
    lectura: "3 min",
    img: "media/blog/blog-03.jpg",
    extracto: "Diez cosas que deberías tener antes de necesitarlas, y tres que nunca debes darle sin receta.",
    cuerpo: "Ten a mano: gasas estériles, vendas autoadhesivas, suero fisiológico, clorhexidina diluida, pinzas, tijera de punta roma, termómetro digital, guantes, una manta y el teléfono de tu veterinario pegado en la refrigeradora. La temperatura normal de un perro o gato va de 38 a 39.2 °C. Lo que nunca debes darle por tu cuenta: paracetamol (tóxico, mortal en gatos), ibuprofeno y aspirina. Ante una herida, lava con suero, cubre y traslada; no apliques cremas humanas ni alcohol. Y si sospechas intoxicación, no provoques el vómito sin indicación: con sustancias corrosivas el vómito hace el doble de daño al subir."
  },
  {
    id: "b04",
    titulo: "Viajar por el Perú con tu mascota",
    categoria: "Estilo de vida",
    lectura: "6 min",
    img: "media/blog/blog-04.jpg",
    extracto: "Requisitos, transportadora adecuada y el truco del ayuno previo para que el viaje no se convierta en un mal recuerdo.",
    cuerpo: "Para viajes interprovinciales te van a pedir carné de vacunación al día y, en avión, certificado de salud emitido por un veterinario colegiado con no más de 10 días de antigüedad. La transportadora debe permitirle pararse y girar completo: más grande no es mejor, porque el exceso de espacio lo golpea en las curvas. Dale la última comida 4 a 6 horas antes de salir, pero agua hasta el momento de partir. Presenta la transportadora en casa una semana antes con la puerta abierta y una manta con tu olor: si el primer contacto con ella es el día del viaje, asociará ese espacio al miedo para siempre. En carretera, paradas cada 2 o 3 horas y jamás lo dejes solo en el auto estacionado."
  },
  {
    id: "b05",
    titulo: "Cachorro recién llegado: la primera semana",
    categoria: "Cachorros",
    lectura: "5 min",
    img: "media/blog/blog-05.jpg",
    extracto: "Qué hacer las primeras 72 horas para que aprenda dónde hacer sus necesidades y duerma la noche completa.",
    cuerpo: "Un cachorro aguanta aproximadamente una hora por cada mes de edad, más una. Con dos meses eso son tres horas: llévalo a su zona apenas despierta, después de comer y después de cada juego. Cuando acierte, premia en el momento exacto, no un minuto después. Si falla, limpia con un producto enzimático: los limpiadores con amoníaco huelen parecido a la orina y lo invitan a repetir en el mismo lugar. Para la noche, pon su cama cerca de ti los primeros días, porque llorar solo en un cuarto ajeno no enseña independencia, genera ansiedad. Vas alejando la cama de a poco y en dos semanas duerme donde quieres sin drama."
  }
];


/* ============================================================
   Capa de datos — el puente entre el frontend y el backend.

   HOY  : lee el catálogo local de data.js y guarda pedidos en el navegador.
   FASE 2: al levantar el servidor Node/Express, detecta /api/health
           automáticamente y pasa a pedirle todo al backend + MySQL.

   NO hay que tocar app.js cuando llegue el backend: solo este archivo.
   ============================================================ */

const API = {
  /* De dónde pedir los datos.
     - Abierto con doble clic o servido desde localhost → el backend vive en el puerto 3000.
     - Publicado en un hosting (GitHub Pages, etc.) → mismo origen. Si no hay backend ahí,
       init() lo detecta y la tienda sigue con el catálogo local, sin errores en consola. */
  base: (() => {
    const h = location.hostname;
    if (!h || h === "localhost" || h === "127.0.0.1") return "http://localhost:3000/api";
    return `${location.origin}/api`;
  })(),
  online: false,

  /* Detecta si el backend está levantado. Si no, trabaja en modo local. */
  async init() {
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 1200);
      const r = await fetch(`${this.base}/health`, { signal: ctrl.signal });
      clearTimeout(t);
      this.online = r.ok;
    } catch {
      this.online = false;
    }
    return this.online;
  },

  async _get(ruta, fallback) {
    if (!this.online) return fallback;
    try {
      const r = await fetch(`${this.base}${ruta}`);
      if (!r.ok) throw new Error(r.status);
      return await r.json();
    } catch (e) {
      console.warn(`[API] falló ${ruta}, uso datos locales.`, e);
      return fallback;
    }
  },

  /* ---- Lecturas ---- */
  getProductos()  { return this._get("/productos", PRODUCTOS); },
  getPlanes()     { return this._get("/planes",    PLANES);    },
  getArticulos()  { return this._get("/articulos", ARTICULOS); },

  /* ---- Escrituras ---- */
  async crearPedido(pedido) {
    if (this.online) {
      try {
        const r = await fetch(`${this.base}/pedidos`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(pedido)
        });
        if (!r.ok) throw new Error(r.status);
        return await r.json();          // { ok:true, codigo:"HP-000123" }
      } catch (e) {
        console.warn("[API] no se pudo guardar el pedido en el servidor.", e);
      }
    }
    // Modo local: el pedido queda guardado en el navegador
    const codigo = "HP-" + Date.now().toString().slice(-6);
    const previos = JSON.parse(localStorage.getItem("hp_pedidos") || "[]");
    previos.unshift({ ...pedido, codigo, fecha: new Date().toISOString(), estado: "pendiente" });
    localStorage.setItem("hp_pedidos", JSON.stringify(previos.slice(0, 50)));
    return { ok: true, codigo, local: true };
  },

  async suscribir(email, origen = "newsletter") {
    if (this.online) {
      try {
        const r = await fetch(`${this.base}/suscriptores`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, origen })
        });
        if (r.ok) return await r.json();
      } catch (e) {
        console.warn("[API] no se pudo registrar el correo.", e);
      }
    }
    const previos = JSON.parse(localStorage.getItem("hp_suscriptores") || "[]");
    if (!previos.some(s => s.email === email)) previos.push({ email, origen, fecha: new Date().toISOString() });
    localStorage.setItem("hp_suscriptores", JSON.stringify(previos));
    return { ok: true, local: true };
  }
};


/* ============================================================
   Huellitas Perú — Lógica de la tienda
   ============================================================ */

/* ---------- Estado ---------- */
const state = {
  productos: [],
  planes: [],
  articulos: [],
  categoria: "todos",
  busqueda: "",
  orden: "destacados",
  carrito: JSON.parse(localStorage.getItem("hp_carrito") || "[]"),   // [{id, qty}]
  plan: localStorage.getItem("hp_plan") || null,                     // id del plan suscrito
  zona: localStorage.getItem("hp_zona") || "lima"
};

const $  = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

const money = n => `${CONFIG.moneda} ${Number(n).toFixed(2)}`;
const esc = s => String(s ?? "").replace(/[&<>"']/g, m =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

const guardar = () => {
  localStorage.setItem("hp_carrito", JSON.stringify(state.carrito));
  state.plan ? localStorage.setItem("hp_plan", state.plan) : localStorage.removeItem("hp_plan");
  localStorage.setItem("hp_zona", state.zona);
};

/* ---------- Media con espacio reservado ----------
   Si la foto/video todavía no existe, se muestra un marcador
   con la ruta exacta donde hay que dejar el archivo.        */
function media(src, alt, icono = "📷", clase = "") {
  const ruta = esc(src || "");
  return `<div class="mediabox ${clase}">
      <div class="ph">
        <div class="ph-ico">${icono}</div>
        <div class="ph-t">Foto pendiente</div>
        <div class="ph-s">${ruta}</div>
      </div>
      ${src ? `<img src="${ruta}" alt="${esc(alt)}" loading="lazy" onerror="this.remove()">` : ""}
    </div>`;
}

/* Si el .mp4 todavía no existe, oculta el reproductor y deja el marcador visible. */
function revisarVideos(root = document) {
  $$("video source", root).forEach(s => {
    if (s.dataset.chk) return;
    s.dataset.chk = "1";
    s.addEventListener("error", () => s.closest("video")?.remove());
  });
}

function estrellas(r) {
  const full = Math.round(r);
  return `<span class="s">${"★".repeat(full)}${"☆".repeat(5 - full)}</span>`;
}

/* ---------- Toast ---------- */
function toast(msg, tipo = "") {
  const wrap = $("#toasts");
  const el = document.createElement("div");
  el.className = `toast ${tipo}`;
  el.innerHTML = msg;
  wrap.appendChild(el);
  setTimeout(() => { el.style.opacity = "0"; el.style.transition = "opacity .3s"; }, 2400);
  setTimeout(() => el.remove(), 2750);
}

/* ============================================================
   PRODUCTOS
   ============================================================ */
function productosVisibles() {
  let lista = state.productos.filter(p => {
    const okCat = state.categoria === "todos" || p.categoria === state.categoria;
    const q = state.busqueda.trim().toLowerCase();
    const okQ = !q || `${p.nombre} ${p.marca} ${p.resumen} ${p.categoria}`.toLowerCase().includes(q);
    return okCat && okQ;
  });
  if (state.orden === "precio-asc")  lista = [...lista].sort((a, b) => a.precio - b.precio);
  if (state.orden === "precio-desc") lista = [...lista].sort((a, b) => b.precio - a.precio);
  if (state.orden === "rating")      lista = [...lista].sort((a, b) => b.rating - a.rating);
  return lista;
}

function cardProducto(p) {
  const off = p.antes > p.precio ? Math.round((1 - p.precio / p.antes) * 100) : 0;
  return `<article class="card" data-id="${p.id}">
    <div class="card-media" data-ver="${p.id}">
      ${media(p.img, p.nombre, "🐾")}
      ${p.badge ? `<span class="card-badge">${esc(p.badge)}</span>` : ""}
      ${off ? `<span class="card-off">-${off}%</span>` : ""}
      ${p.clip ? `<span class="card-clip">▶ Video del dueño</span>` : ""}
    </div>
    <div class="card-body">
      <span class="card-brand">${esc(p.marca)}</span>
      <h3 class="card-title" data-ver="${p.id}">${esc(p.nombre)}</h3>
      <p class="card-sum">${esc(p.resumen)}</p>
      <div class="stars">${estrellas(p.rating)} <span>${p.rating} · ${p.reviews} reseñas</span></div>
      ${p.stock <= 15 ? `<span class="card-stock">¡Solo quedan ${p.stock}!</span>` : ""}
      <div class="card-foot">
        <div>
          <div class="price">${money(p.precio)}</div>
          ${p.antes > p.precio ? `<div class="price-old">${money(p.antes)}</div>` : ""}
        </div>
        <button class="card-add" data-add="${p.id}" aria-label="Agregar ${esc(p.nombre)} al carrito">+</button>
      </div>
    </div>
  </article>`;
}

function pintarProductos() {
  const lista = productosVisibles();
  const cont = $("#grid-productos");
  $("#contador-prod").textContent = `${lista.length} producto${lista.length === 1 ? "" : "s"}`;
  cont.innerHTML = lista.length
    ? lista.map(cardProducto).join("")
    : `<div class="empty" style="grid-column:1/-1">
         <span class="emoji">🔍</span>
         <b>No encontramos nada con ese criterio</b>
         <p>Prueba con otra palabra o cambia de categoría.</p>
       </div>`;
}

function skeletons(n = 8) {
  $("#grid-productos").innerHTML = Array.from({ length: n }, () =>
    `<div class="sk"><div class="b m"></div><div class="b l"></div><div class="b l s"></div></div>`).join("");
}

/* ============================================================
   DETALLE DE PRODUCTO
   ============================================================ */
function verProducto(id) {
  const p = state.productos.find(x => x.id === id);
  if (!p) return;
  $("#modal-producto .modal-card").innerHTML = `
    <button class="icon-btn modal-x" data-cerrar aria-label="Cerrar">✕</button>
    <div class="pd">
      <div class="pd-media">${media(p.img, p.nombre, "🐾")}</div>
      <div class="pd-info">
        <span class="card-brand">${esc(p.marca)}</span>
        <h2>${esc(p.nombre)}</h2>
        <div class="stars">${estrellas(p.rating)} <span>${p.rating} · ${p.reviews} reseñas</span></div>
        <div class="pd-price">
          <span class="price">${money(p.precio)}</span>
          ${p.antes > p.precio ? `<span class="price-old">${money(p.antes)}</span>` : ""}
        </div>
        <p class="pd-desc">${esc(p.descripcion)}</p>
        <ul class="pd-specs">${p.specs.map(s => `<li>${esc(s)}</li>`).join("")}</ul>

        <div class="tip">
          <div class="tip-h">🐾 Recomendación de la tienda</div>
          <h4>${esc(p.recomendacion.titulo)}</h4>
          <p>${esc(p.recomendacion.texto)}</p>
        </div>

        ${p.clip ? `<div class="pd-clip">
            <video controls preload="metadata" poster="">
              <source src="${esc(p.clip)}" type="video/mp4">
            </video>
          </div>
          <p class="card-sum" style="margin-top:8px">Video de recomendación · deja el archivo en <code>${esc(p.clip)}</code></p>` : ""}

        <div class="pd-buy">
          <button class="btn btn-primary btn-lg" data-add="${p.id}">Agregar al carrito · ${money(p.precio)}</button>
          <button class="btn btn-ghost" data-cerrar>Seguir viendo</button>
        </div>
        <p class="card-sum" style="margin-top:12px">🚚 Envío a todo el Perú · Gratis desde ${money(CONFIG.envioGratisDesde)}</p>
      </div>
    </div>`;
  abrirModal("#modal-producto");
  revisarVideos($("#modal-producto"));
}

/* ============================================================
   BLOG
   ============================================================ */
function pintarBlog() {
  $("#grid-blog").innerHTML = state.articulos.map((a, i) => `
    <article class="post ${i === 0 ? "post-feat" : ""}" data-post="${a.id}">
      <div class="post-media">${media(a.img, a.titulo, "📝")}</div>
      <div class="post-body">
        <div class="post-meta"><span class="post-cat">${esc(a.categoria)}</span><span>${esc(a.lectura)} de lectura</span></div>
        <h3>${esc(a.titulo)}</h3>
        <p>${esc(a.extracto)}</p>
        <span class="more">Leer artículo →</span>
      </div>
    </article>`).join("");
}

function verArticulo(id) {
  const a = state.articulos.find(x => x.id === id);
  if (!a) return;
  $("#modal-post .modal-card").innerHTML = `
    <button class="icon-btn modal-x" data-cerrar aria-label="Cerrar">✕</button>
    <div class="art-media">${media(a.img, a.titulo, "📝")}</div>
    <div class="art-body">
      <div class="post-meta"><span class="post-cat">${esc(a.categoria)}</span><span>${esc(a.lectura)} de lectura</span></div>
      <h2>${esc(a.titulo)}</h2>
      <p class="cuerpo">${esc(a.cuerpo)}</p>
      <div class="pd-buy"><button class="btn btn-ghost" data-cerrar>Cerrar</button></div>
    </div>`;
  abrirModal("#modal-post");
}

/* ============================================================
   PLANES DE SUSCRIPCIÓN
   ============================================================ */
function pintarPlanes() {
  $("#grid-planes").innerHTML = state.planes.map(pl => {
    const activo = state.plan === pl.id;
    return `<div class="plan ${pl.destacado ? "top" : ""}">
      ${pl.destacado ? `<span class="plan-tag">Más elegido</span>` : ""}
      <div>
        <h3>${esc(pl.nombre)}</h3>
        <span class="ideal">${esc(pl.ideal)}</span>
      </div>
      <div class="plan-price"><b>${money(pl.precio)}</b><span>${esc(pl.frecuencia)}</span></div>
      <ul>${pl.beneficios.map(b => `<li>${esc(b)}</li>`).join("")}</ul>
      <button class="btn ${activo ? "btn-dark" : pl.destacado ? "btn-primary" : "btn-ghost"} btn-block"
              data-plan="${pl.id}">
        ${activo ? "✓ Plan en el carrito · quitar" : "Suscribirme"}
      </button>
    </div>`;
  }).join("");
}

function togglePlan(id) {
  if (state.plan === id) {
    state.plan = null;
    toast("Suscripción quitada del carrito", "warn");
  } else {
    state.plan = id;
    const pl = state.planes.find(p => p.id === id);
    toast(`✓ ${pl.nombre} agregado — ${Math.round(pl.descuento * 100)} % de descuento activo`, "ok");
    abrirCarrito();
  }
  guardar(); pintarPlanes(); pintarCarrito();
}

/* ============================================================
   CARRITO
   ============================================================ */
function agregar(id, qty = 1) {
  const p = state.productos.find(x => x.id === id);
  if (!p) return;
  const item = state.carrito.find(i => i.id === id);
  if (item) {
    if (item.qty + qty > p.stock) return toast("No hay más stock disponible", "warn");
    item.qty += qty;
  } else {
    state.carrito.push({ id, qty });
  }
  guardar(); pintarCarrito();
  toast(`✓ ${p.nombre} agregado`, "ok");
}

function cambiarQty(id, delta) {
  const item = state.carrito.find(i => i.id === id);
  const p = state.productos.find(x => x.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty > p.stock) { item.qty = p.stock; toast("Llegaste al stock disponible", "warn"); }
  if (item.qty <= 0) state.carrito = state.carrito.filter(i => i.id !== id);
  guardar(); pintarCarrito();
}

function quitar(id) {
  state.carrito = state.carrito.filter(i => i.id !== id);
  guardar(); pintarCarrito();
  toast("Producto eliminado", "warn");
}

function calcular() {
  let subtotal = 0;
  for (const it of state.carrito) {
    const p = state.productos.find(x => x.id === it.id);
    if (p) subtotal += p.precio * it.qty;
  }
  const plan = state.planes.find(p => p.id === state.plan) || null;
  const descuento = plan ? subtotal * plan.descuento : 0;
  const planPrecio = plan ? plan.precio : 0;
  const baseEnvio = subtotal - descuento;

  let envio = 0, envioGratis = false;
  if (subtotal > 0) {
    if (plan) { envioGratis = true; }
    else if (baseEnvio >= CONFIG.envioGratisDesde) { envioGratis = true; }
    else { envio = ENVIOS[state.zona].precio; }
  }
  const total = baseEnvio + envio + planPrecio;
  const unidades = state.carrito.reduce((a, i) => a + i.qty, 0);
  return { subtotal, descuento, planPrecio, plan, envio, envioGratis, total, unidades, baseEnvio };
}

function pintarCarrito() {
  const t = calcular();
  const n = t.unidades + (state.plan ? 1 : 0);
  $("#cart-count").textContent = n;
  $("#cart-count").style.display = n ? "grid" : "none";

  const body = $("#cart-body");
  const vacio = !state.carrito.length && !state.plan;

  if (vacio) {
    body.innerHTML = `<div class="empty">
        <span class="emoji">🛒</span>
        <b>Tu carrito está vacío</b>
        <p>Agrega productos y te los llevamos a cualquier parte del Perú.</p>
        <button class="btn btn-primary" data-cerrar style="margin-top:14px">Ver productos</button>
      </div>`;
  } else {
    const falta = Math.max(0, CONFIG.envioGratisDesde - t.baseEnvio);
    const pct = Math.min(100, (t.baseEnvio / CONFIG.envioGratisDesde) * 100);

    const barra = t.envioGratis
      ? `<div class="free-bar"><div class="t">🎉 ¡Tienes envío gratis a todo el Perú!</div>
           <div class="track"><div class="fill" style="width:100%"></div></div></div>`
      : `<div class="free-bar"><div class="t">Te faltan <b>${money(falta)}</b> para el envío gratis</div>
           <div class="track"><div class="fill" style="width:${pct}%"></div></div></div>`;

    const planHTML = t.plan ? `
      <div class="ci sub">
        <div class="ci-media">🎁</div>
        <div class="ci-info">
          <b>${esc(t.plan.nombre)}</b>
          <span class="m">Suscripción ${esc(t.plan.frecuencia)} · ${Math.round(t.plan.descuento * 100)} % dcto. + envío gratis</span>
          <div class="ci-bottom">
            <button class="ci-del" data-quitar-plan>Quitar suscripción</button>
            <span class="ci-price">${money(t.plan.precio)}</span>
          </div>
        </div>
      </div>` : "";

    const items = state.carrito.map(it => {
      const p = state.productos.find(x => x.id === it.id);
      if (!p) return "";
      return `<div class="ci">
        <div class="ci-media">${media(p.img, p.nombre, "🐾")}</div>
        <div class="ci-info">
          <b>${esc(p.nombre)}</b>
          <span class="m">${esc(p.marca)} · ${money(p.precio)} c/u</span>
          <div class="ci-bottom">
            <div class="qty">
              <button data-menos="${p.id}" aria-label="Quitar uno">−</button>
              <span>${it.qty}</span>
              <button data-mas="${p.id}" aria-label="Agregar uno">+</button>
            </div>
            <button class="ci-del" data-quitar="${p.id}">Eliminar</button>
            <span class="ci-price">${money(p.precio * it.qty)}</span>
          </div>
        </div>
      </div>`;
    }).join("");

    body.innerHTML = barra + planHTML + items;
  }

  $("#cart-foot").innerHTML = vacio ? "" : `
    <div class="totals">
      <div class="row"><span>Subtotal productos</span><span>${money(t.subtotal)}</span></div>
      ${t.descuento ? `<div class="row desc"><span>Descuento suscriptor</span><span>− ${money(t.descuento)}</span></div>` : ""}
      ${t.planPrecio ? `<div class="row"><span>Suscripción mensual</span><span>${money(t.planPrecio)}</span></div>` : ""}
      <div class="row"><span>Envío · ${esc(ENVIOS[state.zona].nombre)}</span>
        <span>${t.envioGratis ? "GRATIS" : money(t.envio)}</span></div>
      <div class="row total"><span>Total</span><span>${money(t.total)}</span></div>
    </div>
    <button class="btn btn-primary btn-block btn-lg" id="ir-checkout">Finalizar compra</button>
    <button class="btn btn-ghost btn-block" data-cerrar>Seguir comprando</button>`;
}

/* ============================================================
   CHECKOUT
   ============================================================ */
function abrirCheckout() {
  if (!state.carrito.length && !state.plan) return toast("Tu carrito está vacío", "warn");
  cerrarCarrito();
  $("#modal-checkout .modal-card").innerHTML = formCheckout();
  abrirModal("#modal-checkout");
  $("#co-departamento").addEventListener("change", e => {
    const d = DEPARTAMENTOS.find(x => x.nombre === e.target.value);
    state.zona = d ? d.zona : "lima";
    guardar();
    $("#co-resumen").innerHTML = resumenCheckout();
    $("#co-plazo").textContent = ENVIOS[state.zona].dias;
  });
  $$(".pay-opt").forEach(o => o.addEventListener("click", () => {
    $$(".pay-opt").forEach(x => x.classList.remove("on"));
    o.classList.add("on");
  }));
  $("#form-checkout").addEventListener("submit", enviarPedido);
}

function resumenCheckout() {
  const t = calcular();
  const lineas = state.carrito.map(it => {
    const p = state.productos.find(x => x.id === it.id);
    return p ? `<div class="l"><span>${esc(p.nombre)} × ${it.qty}</span><span>${money(p.precio * it.qty)}</span></div>` : "";
  }).join("");
  return `
    ${lineas}
    ${t.plan ? `<div class="l"><span>🎁 ${esc(t.plan.nombre)} (mensual)</span><span>${money(t.plan.precio)}</span></div>` : ""}
    ${t.descuento ? `<div class="l" style="color:var(--accent)"><span>Descuento suscriptor</span><span>− ${money(t.descuento)}</span></div>` : ""}
    <div class="l"><span>Envío · ${esc(ENVIOS[state.zona].nombre)}</span><span>${t.envioGratis ? "GRATIS" : money(t.envio)}</span></div>
    <div class="l total"><span>Total a pagar</span><span>${money(t.total)}</span></div>`;
}

function formCheckout() {
  return `
  <button class="icon-btn modal-x" data-cerrar aria-label="Cerrar">✕</button>
  <div class="co">
    <div class="steps"><div class="step on"></div><div class="step on"></div><div class="step"></div></div>
    <h2>Datos de envío</h2>
    <p class="co-sub">Enviamos a los 25 departamentos del Perú. Llegada estimada:
      <b id="co-plazo">${ENVIOS[state.zona].dias}</b>.</p>

    <div class="co-resumen" id="co-resumen">${resumenCheckout()}</div>

    <form id="form-checkout" novalidate>
      <div class="row2">
        <div class="field"><label for="co-nombre">Nombres *</label>
          <input id="co-nombre" name="nombre" placeholder="María Fernanda" required>
          <span class="err">Ingresa tu nombre</span></div>
        <div class="field"><label for="co-apellido">Apellidos *</label>
          <input id="co-apellido" name="apellido" placeholder="Quispe Rojas" required>
          <span class="err">Ingresa tus apellidos</span></div>
      </div>
      <div class="row2">
        <div class="field"><label for="co-dni">DNI o CE *</label>
          <input id="co-dni" name="dni" inputmode="numeric" maxlength="12" placeholder="70123456" required>
          <span class="err">Debe tener entre 8 y 12 dígitos</span></div>
        <div class="field"><label for="co-tel">Celular / WhatsApp *</label>
          <input id="co-tel" name="telefono" inputmode="tel" placeholder="999 888 777" required>
          <span class="err">Ingresa un celular de 9 dígitos</span></div>
      </div>
      <div class="field"><label for="co-email">Correo electrónico *</label>
        <input id="co-email" name="email" type="email" placeholder="maria@correo.com" required>
        <span class="err">Ingresa un correo válido</span></div>

      <div class="row2">
        <div class="field"><label for="co-departamento">Departamento *</label>
          <select id="co-departamento" name="departamento" required>
            ${DEPARTAMENTOS.map(d => `<option value="${esc(d.nombre)}" ${d.zona === state.zona && d.nombre === "Lima" ? "selected" : ""}>${esc(d.nombre)}</option>`).join("")}
          </select>
          <span class="err">Elige tu departamento</span></div>
        <div class="field"><label for="co-distrito">Provincia y distrito *</label>
          <input id="co-distrito" name="distrito" placeholder="Lima · Miraflores" required>
          <span class="err">Indica provincia y distrito</span></div>
      </div>
      <div class="field"><label for="co-direccion">Dirección *</label>
        <input id="co-direccion" name="direccion" placeholder="Av. Larco 123, dpto. 502" required>
        <span class="err">Ingresa tu dirección</span></div>
      <div class="field"><label for="co-referencia">Referencia (opcional)</label>
        <input id="co-referencia" name="referencia" placeholder="Frente al parque, edificio azul"></div>

      <h2 style="font-size:19px;margin:24px 0 4px">Método de pago</h2>
      <p class="co-sub">Confirmamos tu pedido por WhatsApp antes de despacharlo.</p>
      <div class="pay-opts">
        <label class="pay-opt on"><input type="radio" name="pago" value="Yape / Plin" checked> 📱 Yape o Plin</label>
        <label class="pay-opt"><input type="radio" name="pago" value="Tarjeta de crédito o débito"> 💳 Tarjeta de crédito o débito</label>
        <label class="pay-opt"><input type="radio" name="pago" value="Transferencia bancaria"> 🏦 Transferencia bancaria</label>
        <label class="pay-opt"><input type="radio" name="pago" value="Contra entrega"> 💵 Pago contra entrega (solo Lima)</label>
      </div>

      <div class="field"><label for="co-notas">Notas para el repartidor (opcional)</label>
        <textarea id="co-notas" name="notas" rows="2" placeholder="Tengo un perro grande, tocar timbre 2 veces"></textarea></div>

      <button class="btn btn-primary btn-block btn-lg" type="submit">Confirmar pedido</button>
      <p class="co-sub" style="text-align:center;margin-top:12px">🔒 Tus datos se usan solo para procesar el envío.</p>
    </form>
  </div>`;
}

function validar(form) {
  let ok = true;
  const marca = (el, bien) => {
    el.closest(".field").classList.toggle("error", !bien);
    if (!bien) ok = false;
  };
  marca(form.nombre,      form.nombre.value.trim().length >= 2);
  marca(form.apellido,    form.apellido.value.trim().length >= 2);
  marca(form.dni,         /^\d{8,12}$/.test(form.dni.value.replace(/\s/g, "")));
  marca(form.telefono,    /^\d{9}$/.test(form.telefono.value.replace(/\D/g, "")));
  marca(form.email,       /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.value.trim()));
  marca(form.departamento, !!form.departamento.value);
  marca(form.distrito,    form.distrito.value.trim().length >= 3);
  marca(form.direccion,   form.direccion.value.trim().length >= 5);
  return ok;
}

async function enviarPedido(e) {
  e.preventDefault();
  const form = e.target;
  if (!validar(form)) {
    toast("Revisa los campos marcados en rojo", "warn");
    form.querySelector(".field.error input, .field.error select")?.focus();
    return;
  }
  const btn = form.querySelector('button[type="submit"]');
  btn.disabled = true; btn.textContent = "Procesando…";

  const t = calcular();
  const pedido = {
    cliente: {
      nombre: form.nombre.value.trim(),
      apellido: form.apellido.value.trim(),
      dni: form.dni.value.trim(),
      telefono: form.telefono.value.trim(),
      email: form.email.value.trim()
    },
    envio: {
      departamento: form.departamento.value,
      distrito: form.distrito.value.trim(),
      direccion: form.direccion.value.trim(),
      referencia: form.referencia.value.trim(),
      zona: state.zona,
      costo: t.envio,
      plazo: ENVIOS[state.zona].dias
    },
    items: state.carrito.map(it => {
      const p = state.productos.find(x => x.id === it.id);
      return { id: p.id, nombre: p.nombre, precio: p.precio, cantidad: it.qty, subtotal: +(p.precio * it.qty).toFixed(2) };
    }),
    suscripcion: t.plan ? { id: t.plan.id, nombre: t.plan.nombre, precio: t.plan.precio } : null,
    pago: form.pago.value,
    notas: form.notas.value.trim(),
    totales: {
      subtotal: +t.subtotal.toFixed(2),
      descuento: +t.descuento.toFixed(2),
      envio: +t.envio.toFixed(2),
      suscripcion: +t.planPrecio.toFixed(2),
      total: +t.total.toFixed(2)
    }
  };

  const res = await API.crearPedido(pedido);
  pantallaExito(res.codigo, pedido, res.local);

  state.carrito = []; state.plan = null;
  guardar(); pintarCarrito(); pintarPlanes();
}

function pantallaExito(codigo, pedido, local) {
  const texto = encodeURIComponent(
    `¡Hola ${CONFIG.tienda}! Acabo de hacer el pedido ${codigo}.\n` +
    `Nombre: ${pedido.cliente.nombre} ${pedido.cliente.apellido}\n` +
    `Envío: ${pedido.envio.direccion}, ${pedido.envio.distrito}, ${pedido.envio.departamento}\n` +
    pedido.items.map(i => `• ${i.nombre} x${i.cantidad} — ${CONFIG.moneda} ${i.subtotal.toFixed(2)}`).join("\n") +
    (pedido.suscripcion ? `\n• ${pedido.suscripcion.nombre} (mensual)` : "") +
    `\nTotal: ${CONFIG.moneda} ${pedido.totales.total.toFixed(2)} · Pago: ${pedido.pago}`
  );
  $("#modal-checkout .modal-card").innerHTML = `
    <button class="icon-btn modal-x" data-cerrar aria-label="Cerrar">✕</button>
    <div class="ok-box">
      <div class="big">🐾</div>
      <h2>¡Pedido confirmado!</h2>
      <p>Gracias <b>${esc(pedido.cliente.nombre)}</b>. Te escribiremos por WhatsApp para coordinar el pago y el despacho.</p>
      <div class="ok-code">${esc(codigo)}</div>
      <p>Llega a <b>${esc(pedido.envio.departamento)}</b> en ${esc(pedido.envio.plazo)}.</p>
      <div class="pd-buy" style="justify-content:center;margin-top:20px">
        <a class="btn btn-accent btn-lg" target="_blank" rel="noopener"
           href="https://wa.me/${CONFIG.whatsapp}?text=${texto}">Enviar pedido por WhatsApp</a>
        <button class="btn btn-ghost" data-cerrar>Seguir comprando</button>
      </div>
      ${local ? `<p class="co-sub" style="margin-top:18px">Guardado en este navegador. Al conectar el backend, los pedidos se guardarán en MySQL.</p>` : ""}
    </div>`;
}

/* ============================================================
   MODALES Y DRAWER
   ============================================================ */
function abrirModal(sel) {
  $(sel).classList.add("open");
  $("#overlay").classList.add("open");
  document.body.style.overflow = "hidden";
}
function cerrarTodo() {
  $$(".modal").forEach(m => m.classList.remove("open"));
  $("#drawer").classList.remove("open");
  $("#overlay").classList.remove("open");
  document.body.style.overflow = "";
}
function abrirCarrito() {
  pintarCarrito();
  $("#drawer").classList.add("open");
  $("#overlay").classList.add("open");
  document.body.style.overflow = "hidden";
}
function cerrarCarrito() {
  $("#drawer").classList.remove("open");
  $("#overlay").classList.remove("open");
  document.body.style.overflow = "";
}

/* ============================================================
   ENVÍOS Y PIE
   ============================================================ */
function pintarEnvios() {
  const colores = { lima: "#FF6B35", costa: "#12B3A3", sierra: "#7C6BFF", selva: "#2E9E5B" };
  $("#zonas").innerHTML = Object.entries(ENVIOS).map(([k, z]) => `
    <div class="zona">
      <span class="dot" style="background:${colores[k]}"></span>
      <div><b>${esc(z.nombre)}</b><span>Entrega en ${esc(z.dias)}</span></div>
      <span class="tarifa">${money(z.precio)}</span>
    </div>`).join("");
}

/* ============================================================
   ARRANQUE
   ============================================================ */
async function iniciar() {
  // Datos de marca en el DOM
  $$("[data-tienda]").forEach(el => el.textContent = CONFIG.tienda);
  $$("[data-envio-gratis]").forEach(el => el.textContent = money(CONFIG.envioGratisDesde));
  const waURL = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent("¡Hola! Quiero consultar sobre un producto 🐾")}`;
  $("#wa-link").href = waURL;
  const waFlot = $("#wa-flotante");
  waFlot.href = waURL; waFlot.target = "_blank"; waFlot.rel = "noopener";
  $("#mail-link").href = `mailto:${CONFIG.email}`;
  $("#mail-link").textContent = CONFIG.email;
  $("#ig-link").textContent = CONFIG.instagram;
  $("#anio").textContent = new Date().getFullYear();

  revisarVideos();
  skeletons();

  // ¿Backend levantado?
  await API.init();
  const flag = $("#api-flag");
  flag.classList.toggle("online", API.online);
  flag.querySelector("span.txt").textContent = API.online
    ? "Conectado al backend"
    : "Datos locales (backend apagado)";

  [state.productos, state.planes, state.articulos] = await Promise.all([
    API.getProductos(), API.getPlanes(), API.getArticulos()
  ]);

  // Filtros de categoría
  $("#filtros").innerHTML = CATEGORIAS.map(c =>
    `<button class="chip ${c.id === "todos" ? "active" : ""}" data-cat="${c.id}">${c.icono} ${c.nombre}</button>`).join("");

  pintarProductos(); pintarPlanes(); pintarBlog(); pintarEnvios(); pintarCarrito();
}

/* ---------- Delegación de eventos ---------- */
document.addEventListener("click", e => {
  const el = e.target.closest("[data-add],[data-ver],[data-cat],[data-plan],[data-post],[data-cerrar],[data-mas],[data-menos],[data-quitar],[data-quitar-plan]");
  if (!el) return;

  if (el.dataset.add !== undefined)   return agregar(el.dataset.add);
  if (el.dataset.ver !== undefined)   return verProducto(el.dataset.ver);
  if (el.dataset.plan !== undefined)  return togglePlan(el.dataset.plan);
  if (el.dataset.post !== undefined)  return verArticulo(el.dataset.post);
  if (el.dataset.mas !== undefined)   return cambiarQty(el.dataset.mas, 1);
  if (el.dataset.menos !== undefined) return cambiarQty(el.dataset.menos, -1);
  if (el.dataset.quitar !== undefined) return quitar(el.dataset.quitar);
  if (el.hasAttribute("data-quitar-plan")) { state.plan = null; guardar(); pintarPlanes(); pintarCarrito(); return toast("Suscripción quitada", "warn"); }
  if (el.hasAttribute("data-cerrar"))  return cerrarTodo();

  if (el.dataset.cat !== undefined) {
    state.categoria = el.dataset.cat;
    $$("#filtros .chip").forEach(c => c.classList.toggle("active", c === el));
    pintarProductos();
  }
});

document.addEventListener("DOMContentLoaded", () => {
  iniciar();

  $("#btn-carrito").addEventListener("click", abrirCarrito);
  $("#overlay").addEventListener("click", cerrarTodo);
  $("#cerrar-carrito").addEventListener("click", cerrarCarrito);
  document.addEventListener("keydown", e => e.key === "Escape" && cerrarTodo());

  $("#cart-foot").addEventListener("click", e => {
    if (e.target.id === "ir-checkout") abrirCheckout();
  });

  $("#buscar").addEventListener("input", e => { state.busqueda = e.target.value; pintarProductos(); });
  $("#orden").addEventListener("change", e => { state.orden = e.target.value; pintarProductos(); });

  $("#burger").addEventListener("click", () => $("#nav").classList.toggle("open"));
  $$("#nav a").forEach(a => a.addEventListener("click", () => $("#nav").classList.remove("open")));

  $("#form-news").addEventListener("submit", async e => {
    e.preventDefault();
    const input = e.target.querySelector("input");
    const email = input.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return toast("Ingresa un correo válido", "warn");
    await API.suscribir(email);
    input.value = "";
    toast("✓ ¡Listo! Te escribiremos con las ofertas de la semana", "ok");
  });
});
