/* =========================================================
   ZONA BARIÁTRICA — CATÁLOGO (fuente única de verdad)
   ---------------------------------------------------------
   Este archivo contiene los productos y sus tablas
   nutricionales. Se extrajo de index.html en la Fase 3 para
   que la tienda Y el Selector Inteligente (/encuentra-tu-
   suplemento) usen EXACTAMENTE los mismos datos, en lugar de
   mantener dos copias que se desincronizan.

   PARA EDITAR PRECIOS O PRODUCTOS: se hace aquí y en las
   páginas estáticas de categoría (proteinas.html, etc.).

   Debe cargarse ANTES del script principal de index.html.
   ========================================================= */
const BN = "img/bn-";
const LVL = "img/lvl-";
const BF = "img/bf-";
const NF = "img/nf-";
const SP = "img/sp-";
const NX = "img/nx-";

const tn = {
  fibra_bn: {
    srv: "1 Scoop (5g)", srvs: "64 servicios por envase",
    filas: [
      ["Carbohidratos","5 g","2%"],
      ["Fibra dietética","5 g","20%"],
      ["Azúcar","0 g","0%"],
      ["Grasas","0 g","0%"],
      ["Proteína","0 g","0%"]
    ]
  },
  biotina: {
    srv: "2 gomitas", srvs: "45 porciones por envase",
    filas: [
      ["Calorías","20 kcal",""],
      ["Carbohidratos totales","—",""],
      ["Azúcares totales","1 g",""],
      ["Azúcares añadidos","1 g",""],
      ["Biotina","10,000 mcg",""]
    ],
    nota: "2 gomitas al día, preferiblemente con una comida. La biotina puede interferir con pruebas de laboratorio."
  },
  hierro: {
    srv: "1 gomita masticable", srvs: "90 gomitas por envase",
    filas: [
      ["Calorías","15 kcal",""],
      ["Grasa total","0.5 g","1%"],
      ["Carbohidratos totales","4 g","1%"],
      ["Azúcares totales","0 g",""],
      ["Azúcar Alcohol","4 g",""],
      ["Vitamina C (Ác. Ascórbico)","60 mg","67%"],
      ["Hierro (fumarato ferroso)","45 mg","250%"],
      ["Sodio","20 mg","1%"]
    ],
    nota: "Vía oral. Adultos: 1 gomita masticable al día."
  },
  multivit: {
    srv: "4 gomitas", srvs: "30 porciones por envase",
    filas: [
      ["Calorías","10 kcal",""],
      ["Grasa total","0 g","0%"],
      ["Carbohidratos totales","1.5 g","1%"],
      ["Azúcar","1 g",""],
      ["Proteína","0 g","0%"],
      ["Vitamina A (Retinol)","560 mcg","63%"],
      ["Vitamina C","45 mg","50%"],
      ["Vitamina D3","18.8 mcg","94%"],
      ["Vitamina E","15 mg","100%"],
      ["Vitamina B1 (Tiamina)","12 mg","250%"],
      ["Vitamina B2","430 mcg","33%"],
      ["Vitamina B3","5 mg","31%"],
      ["Vitamina B6","500 mcg","29%"],
      ["Ácido fólico","650 mcg","84%"],
      ["Vitamina B12 (Metilcobalamina)","425 mcg","5833%"],
      ["Biotina","150 mcg","500%"],
      ["Ácido pantoténico","2.5 mg","50%"],
      ["Calcio","1400 mcg","23%"],
      ["Hierro (fumarato ferroso)","50 mg","63%"],
      ["Yodo","38 mcg","25%"],
      ["Magnesio","100 mg","24%"],
      ["Zinc","11 mg","68%"],
      ["Selenio","18 mcg","32%"],
      ["Cobre","1 mg","56%"],
      ["Manganeso","500 mcg","22%"],
      ["Cromo","30 mcg","86%"],
      ["Molibdeno","18.8 mcg","42%"]
    ]
  },
  b12: {
    srv: "3 gomitas masticables", srvs: "30 porciones por envase",
    filas: [
      ["Folato (200 mcg ác. fólico)","340 mcg DFE","85%"],
      ["Vitamina B12 (metilcobalamina)","1,000 mcg","41,667%"]
    ]
  },
  liquid: {
    srv: "30 ml", srvs: "33 porciones por envase",
    filas: [
      ["Calorías","100 kcal",""],
      ["Proteínas","20 g",""],
      ["Grasa total","0.0 g",""],
      ["Carbohidrato total","6.0 g",""],
      ["Fibra","6 g",""],
      ["Hierro","50 mg",""],
      ["Calcio","1 mg",""],
      ["Sodio","10 mg",""],
      ["Potasio","20 mg",""],
      ["Fósforo","30 mcg",""],
      ["Biotina","20 mcg",""]
    ],
    nota: "Sin lactosa · 0% azúcar"
  },
  whey: {
    srv: "3 Scoops (48g)", srvs: "31 servicios por envase",
    filas: [
      ["Calorías","176 kcal",""],
      ["Proteína","30 g",""],
      ["Grasas","2.0 g",""],
      ["Grasas saturadas","1 g",""],
      ["Carbohidratos","3.7 g",""],
      ["Azúcares","1 g",""],
      ["Fibra dietética","1 g",""],
      ["Sodio","83 mg",""],
      ["Ácido fólico","100 mcg","26%"],
      ["Biotina","7.5 mcg","25%"],
      ["Niacina","4.96 mg","45%"],
      ["Vitamina A","252 mcg","44%"],
      ["Vitamina B1","375 mcg","47%"],
      ["Vitamina B2","425 mcg","51%"],
      ["Vitamina B6","500 mcg","54%"],
      ["Vitamina B12","1.5 mcg","71%"],
      ["Vitamina C","20 mg","25%"],
      ["Vitamina D","2.8 mcg","45%"],
      ["Vitamina E","8.7 mg","68%"],
      ["Vitamina K","6.25 mcg","8%"],
      ["Calcio","286 mg","35%"],
      ["Cobre","500 mcg","77%"],
      ["Cromo","30 mcg","136%"],
      ["Hierro","5.5 mg","26%"],
      ["Magnesio","25 mg","10%"],
      ["Manganeso","0.5 mg","22%"],
      ["Selenio","5 mcg","12%"],
      ["Yodo","37.5 mcg","38%"],
      ["Zinc","3.75 mg","38%"]
    ],
    nota: "Sin azúcares añadidos · Sin colorantes artificiales · Sin gluten · Deslactosada"
  },
  lvl_pro: {
    srv: "1 Scoop (40g)", srvs: "25 servicios por envase",
    filas: [
      ["Calorías","145–155 kcal",""],
      ["Proteína","27 g","52%"],
      ["Grasas totales","< 1 g","< 1.43%"],
      ["Grasas Saturadas","0 g","0%"],
      ["Sodio","130–135 mg",""],
      ["Carbohidratos totales","2 g","0.7%"],
      ["Vitamina A","160 mcg","17.8%"],
      ["Vitamina C","20 mg","22.2%"],
      ["Vitamina D","3 mcg","15%"],
      ["Vitamina E","1.8 mg","12%"],
      ["Vitamina B1","0.2 mg","16.7%"],
      ["Vitamina B2","0.5 mg","38.5%"],
      ["Vitamina B3","3 mg","18.8%"],
      ["Vitamina B5","1 mg","20%"],
      ["Vitamina B6","0.3 mg","15%"],
      ["Vitamina B9","80 mcg","20%"],
      ["Vitamina B12","1 mcg","41.7%"],
      ["Biotina","6 mcg","20%"],
      ["Calcio","200 mg","20%"],
      ["Hierro","2.8 mg","15.6%"],
      ["Magnesio","62 mg","15.5%"],
      ["Zinc","2.8 mg","25.5%"],
      ["Selenio","12 mcg","21.8%"],
      ["Vitamina K","12 mcg","10%"],
      ["Yodo","30 mcg","20%"],
      ["Cobre","180 mcg","20%"],
      ["Manganeso","0.6 mg","26.1%"],
      ["Molibdeno","9 mcg","20%"]
    ],
    nota: "Endulzado con stevia natural · Sin azúcares añadidos · Sin gluten · Apto bariátrico"
  },
  lvl_col: {
    srv: "1 Scoop (12g)", srvs: "41 servicios por envase",
    filas: [
      ["Calorías","40 kcal","2%"],
      ["Proteína (colágeno)","9 g","18%"],
      ["Grasas totales","0.1 g","0.1%"],
      ["Grasas Saturadas","0 g","0%"],
      ["Sodio","10 mg","0.4%"],
      ["Carbohidratos totales","0.5 g","0.2%"],
      ["Vitamina A","134.4 mcg","15%"],
      ["Vitamina C","46.8 mg","52%"],
      ["Vitamina D","2.5 mcg","17%"],
      ["Vitamina E","10 mg","67%"],
      ["Vitamina B1","0.2 mg","17%"],
      ["Vitamina B2","0.2 mg","15%"],
      ["Vitamina B3","2.5 mg","16%"],
      ["Vitamina B5","0.8 mg","16%"],
      ["Vitamina B6","0.2 mg","12%"],
      ["Vitamina B9","67.2 mcg","17%"],
      ["Vitamina B12","0.4 mcg","17%"],
      ["Biotina","10 mcg","33%"],
      ["Calcio","178 mg","18%"],
      ["Hierro","2.5 mg","14%"],
      ["Magnesio","55.1 mg","13%"],
      ["Zinc","2.4 mg","22%"],
      ["Selenio","10.1 mcg","18%"],
      ["Vitamina K","10.1 mcg","8%"],
      ["Yodo","25.2 mcg","17%"],
      ["Cobre","151.2 mcg","17%"],
      ["Manganeso","0.5 mg","22%"],
      ["Molibdeno","7.6 mcg","17%"]
    ],
    nota: "Con colágeno hidrolizado, camu camu y arándano · Sin azúcares añadidos · Apto bariátrico"
  },
  lvl_fib: {
    srv: "1 Scoop (10g)", srvs: "20 servicios por envase",
    filas: [
      ["Calorías","27 kcal","1.4%"],
      ["Grasas totales","0 g","0%"],
      ["Carbohidratos totales","6.2 g","2.3%"],
      ["Fibra dietética","6.2 g","22.1%"],
      ["Vitamina A","159.5 mcg","17.7%"],
      ["Vitamina C","19.9 mg","22.1%"],
      ["Vitamina D","3 mcg","15%"],
      ["Vitamina E","1.8 mg","12%"],
      ["Vitamina B1","0.2 mg","16.7%"],
      ["Vitamina B2","0.2 mg","15.4%"],
      ["Vitamina B3","3 mg","18.8%"],
      ["Vitamina B5","1 mg","20%"],
      ["Vitamina B6","0.3 mg","17.7%"],
      ["Vitamina B9","79.8 mcg","20%"],
      ["Vitamina B12","0.5 mcg","20.8%"],
      ["Biotina","6 mcg","20%"],
      ["Calcio","199.4 mg","15.3%"],
      ["Hierro","2.8 mg","15.6%"],
      ["Magnesio","61.8 mg","14.7%"],
      ["Zinc","2.8 mg","25.5%"],
      ["Selenio","12 mcg","21.8%"],
      ["Vitamina K","12 mcg","10%"],
      ["Yodo","29.9 mcg","19.9%"],
      ["Cobre","179.5 mcg","19.9%"],
      ["Manganeso","0.6 mg","26.1%"],
      ["Molibdeno","9 mcg","20%"]
    ],
    nota: "Fibra inulina · Sabor manzana verde · Sin azúcares añadidos · Apto bariátrico"
  },
  /* Bariatric Fusion multivitamínico masticable. La MISMA tabla
     sirve para los dos sabores (tropical y bayas mixtas): entre
     ellos cambia el saborizante, no la fórmula. Transcrita de la
     etiqueta del envase importado (Formulations SAS INC. dba
     Bariatric Fusion, EE. UU. · distribuye Farmawell S.A.C.). */
  /* Transcrita de la etiqueta del envase (foto del 09-09-2026).
     La etiqueta declara por porción de 25g y por 100g, y NO
     declara % de valor diario: por eso la tercera columna va
     vacía y sale como "—".

     El aminograma completo (18 aminoácidos) vive en la ficha
     estática /producto/whey-protein-isolate-nutrifath. Aquí van
     los BCAA, la glutamina y todas las vitaminas y minerales,
     que es lo que se consulta al comparar productos.

     "Aminoácidos totales 23.4 g" es la SUMA de los 18 valores
     del aminograma, no una línea impresa en la etiqueta. */
  nf_isolate: {
    srv: "1 porción (25g, 1 cuchara)", srvs: "40 porciones por envase",
    filas: [
      ["Aminoácidos totales (suma del aminograma)","23.4 g",""],
      ["BCAA totales","5,306 mg",""],
      ["Leucina (BCAA)","2,410 mg",""],
      ["Isoleucina (BCAA)","1,543 mg",""],
      ["Valina (BCAA)","1,353 mg",""],
      ["Glutamina","4,059 mg",""],
      ["Tiamina (B1)","1 mg",""],
      ["Riboflavina (B2)","0.5 mg",""],
      ["Niacina (B3)","0.5 mg",""],
      ["Ácido pantoténico (B5)","2.5 mg",""],
      ["Piridoxina (B6)","0.8 mg",""],
      ["Ácido fólico (B9)","200 mcg",""],
      ["Metilcobalamina (B12)","100 mcg",""],
      ["Biotina","75 mcg",""],
      ["Hierro","1 mg",""],
      ["Calcio","120 mg",""],
      ["Potasio","230 mg",""],
      ["Magnesio","100 mg",""],
      ["Zinc","4.2 mg",""],
      ["Selenio","18 mcg",""]
    ],
    nota: "Valores por porción de 25g transcritos de la etiqueta del envase; la etiqueta no declara % de valor diario. Vía oral: 1 porción al día disuelta en 200 a 300ml de agua. Fabricado en una instalación que también procesa leche, soya, trigo, huevo, maní, frutos secos, pescado y mariscos. No recomendado para personas con alergia a los lácteos. Almacenar a no más de 30 °C."
  },

  colageno_bn: {
    srv: "1 scoop (10 g)", srvs: "50 servicios por envase",
    filas: [
      ["Calorías","40",""],
      ["Grasa total","0 g",""],
      ["Grasa saturada","0 g",""],
      ["Colesterol","0 mg",""],
      ["Sodio","66.6 mg",""],
      ["Carbohidratos totales","0 g",""],
      ["Fibra dietética","0 g",""],
      ["Azúcares","0 g",""],
      ["Proteínas","9.3 g",""],
      ["Calcio","1,200 mg",""],
      ["Fósforo","14.5 mg",""],
      ["Magnesio","15 mg",""],
      ["Vitamina C","8.53 mg",""],
      ["Vitamina D","75 mcg (3,000 UI)",""],
      ["Niacina (B3)","1.8 mg",""],
      ["Vitamina E","1.2 mg",""],
      ["Ácido pantoténico (B5)","0.6 mg",""],
      ["Vitamina B6 (piridoxina)","0.2 mg",""],
      ["Riboflavina","1.5 mg",""],
      ["Tiamina","0.13 mg",""],
      ["Ácido fólico (B9)","20 mcg",""],
      ["Biotina (B8)","15 mcg",""],
      ["Vitamina B12 (cianocobalamina)","0.2 mcg",""]
    ],
    nota: "Sabor arándanos. Valores tomados de la etiqueta del envase."
  },

  bf_multivit: {
    srv: "1 tableta masticable", srvs: "120 porciones por envase",
    filas: [
      ["Calorías","5",""],
      ["Grasa total","0 g","0%"],
      ["Carbohidratos totales","1.5 g","<1%"],
      ["Azúcar","1 g",""],
      ["Proteína total","0 g","0%"],
      ["Vitamina A (retinol acetato)","560 mcg RAE","63%"],
      ["Vitamina C (ácido ascórbico)","45 mg","50%"],
      ["Vitamina D3 (colecalciferol)","18.8 mcg","94%"],
      ["Vitamina E (acetato de DL-alfa tocoferil)","15 mg","100%"],
      ["Vitamina B1 (tiamina)","3 mg","250%"],
      ["Vitamina B2 (riboflavina)","430 mcg","33%"],
      ["Vitamina B3 (niacinamida)","5 mg","31%"],
      ["Vitamina B6 (5-fosfato de piridoxal)","500 mcg","29%"],
      ["Folato (200 mcg ácido fólico)","335 mcg DFE","84%"],
      ["Vitamina B12 (metilcobalamina)","140 mcg","5,833%"],
      ["Biotina","150 mcg","500%"],
      ["Ácido pantoténico (D-pantotenato de calcio)","2.5 mg","50%"],
      ["Calcio (citrato y carbonato)","300 mg","23%"],
      ["Hierro (fumarato ferroso)","11.3 mg","63%"],
      ["Yodo (yoduro de potasio)","38 mcg","25%"],
      ["Magnesio (óxido de magnesio)","100 mg","24%"],
      ["Zinc (quelato aminoácido)","7.5 mg","68%"],
      ["Selenio (quelato aminoácido)","18 mcg","32%"],
      ["Cobre (quelato aminoácido)","500 mcg","56%"],
      ["Manganeso (quelato aminoácido)","500 mcg","22%"],
      ["Cromo (quelato aminoácido)","30 mcg","86%"],
      ["Molibdeno (quelato)","18.8 mcg","42%"]
    ],
    nota: "Vía oral. Adultos: 1 tableta masticable al día; no exceder la dosis recomendada. Libre de lácteos, gluten, soya, maní, frutos secos, huevo, mariscos y pescado; sin conservantes, saborizantes, colorantes ni endulzantes artificiales. Conservar en lugar fresco y seco, a no más de 30 °C. Los complementos alimenticios no deben utilizarse como sustitutos de una dieta variada y equilibrada."
  },
  /* GENO DEEP CARE ADVANCE (Safie Pharma). Transcrita de la
     etiqueta del envase (foto del 23-09-2026). */
  geno: {
    srv: "20 g (2 cucharadas)", srvs: "20 porciones por envase",
    filas: [
      ["Energía","76 kcal","3.8%"],
      ["Proteína","19 g","26%"],
      ["Carbohidratos totales","0.5 g","0.2%"],
      ["Azúcares","0 g","0%"],
      ["Grasa total","0 g","0%"],
      ["Grasa saturada","0 g","0%"],
      ["Colesterol","0 mg","0%"],
      ["Sodio","0 mg","0%"],
      ["Fibra dietética","0 g","0%"]
    ],
    nota: "Los porcentajes de valores diarios están basados en una dieta de 2000 calorías."
  },
  /* Sabor chocolate (29-10-2026): su etiqueta trae otra porción (40 g). */
  geno_chocolate: {
    srv: "40 g (4 scoops)", srvs: "10 porciones por envase",
    filas: [
      ["Calorías","160 kcal","8%"],
      ["Grasa total","0 g","0%"],
      ["Grasa saturada","0 g","0%"],
      ["Colesterol","0 mg","0%"],
      ["Sodio","0 mg","0%"],
      ["Carbohidratos totales","0.5 g","0.2%"],
      ["Fibra dietética","0 g","0%"],
      ["Azúcares","0 g","0%"],
      ["Proteína","39.5 g","53%"]
    ],
    nota: "Sabor a chocolate, endulzado con stevia. Sin azúcar, sin lactosa, sin gluten. Los porcentajes de valores diarios están basados en una dieta de 2000 calorías."
  },
  /* READY-GDC proteína líquida 1 L (Safie Pharma). Transcrita de la
     etiqueta del sabor naranja (foto del 29-10-2026). */
  ready: {
    srv: "30 mL (1 medida)", srvs: "33 porciones por envase",
    filas: [
      ["Calorías","80 kcal","4%"],
      ["Grasa total","0 g","0%"],
      ["Grasa saturada","0 g","0%"],
      ["Colesterol","0 mg","0%"],
      ["Sodio","0 mg","0%"],
      ["Carbohidratos totales","0 g","0%"],
      ["Fibra dietética","0 g","0%"],
      ["Azúcares","0 g","0%"],
      ["Proteína","20 g","27%"],
      ["Vitamina C","90 mg","100%"],
      ["Vitamina D3","20 mcg","100%"],
      ["Zinc","11 mg","100%"],
      ["Vitamina B1","1 mg","83%"],
      ["Vitamina B6","1.5 mg","87%"],
      ["Magnesio","400 mg","95%"]
    ],
    nota: "Con colágeno hidrolizado, L-arginina (4 g por porción), L-triptófano y glutamina. Sin azúcar, sin grasa, sin gluten y sin lactosa. Los porcentajes de valores diarios están basados en una dieta de 2000 calorías."
  },
  /* READY-GDC sabor neutro: su etiqueta trae otros %VD (zinc, B1, B6)
     y no lleva saborizante ni colorante. Transcrita tal cual. */
  ready_neutro: {
    srv: "30 mL (1 vaso)", srvs: "33 porciones por envase",
    filas: [
      ["Calorías","80 kcal","4%"],
      ["Grasa total","0 g","0%"],
      ["Grasa saturada","0 g","0%"],
      ["Colesterol","0 mg","0%"],
      ["Sodio","0 mg","0%"],
      ["Carbohidratos totales","0 g","0%"],
      ["Fibra dietética","0 g","0%"],
      ["Azúcares","0 g","—"],
      ["Proteína","20 g","27%"],
      ["Vitamina C","90 mg","100%"],
      ["Vitamina D3","20 mcg","100%"],
      ["Zinc","11 mg","168%"],
      ["Vitamina B1","1 mg","67%"],
      ["Vitamina B6","1.5 mg","67%"],
      ["Magnesio","400 mg","95%"]
    ],
    nota: "Sin saborizante ni colorante. Con colágeno hidrolizado, L-arginina, L-triptófano y glutamina. Sin azúcar, sin grasa, sin gluten y sin lactosa. Los porcentajes de valores diarios están basados en una dieta de 2000 calorías."
  }
};
/* Fin de la campaña Navidad: los packs con "hasta" dejan de verse (y de
   cobrarse) el día siguiente, hora de Lima. */
const CAMPANA_NAVIDAD_HASTA = "2026-12-31";
const productos = [
  // OFERTA ESPECIAL
  { id:"oferta1", tipo:"oferta", marcaTipo:"bn",
    brand:"B&N", eligibleForBnQuantityDiscount:false, cat:"oferta", destacado:true, marca:"Bari&Nutrition",
    nombre:"Pack x2 Proteínas Líquidas",
    desc:"Llévate 2 proteínas líquidas para tu recuperación post cirugía bariátrica. Sin lactosa, enriquecidas en fibra, aminoácidos, vitaminas y minerales.",
    incluye:"Proteína líquida x2 · Sabores a elección: Maracumango o Fresa",
    tags:["Sin lactosa","20g proteína","Post operatorio"],
    precio:360, precioN:400, ahorro:40,
    img: "img/oferta-2liquidas.jpg",
    seleccionSabor:[{label:"Proteína Líquida 1",sabores:["Maracumango","Fresa"]},{label:"Proteína Líquida 2",sabores:["Maracumango","Fresa"]}],
    uso:"Ideal para la etapa post operatoria.", tn:null },

  { id:"oferta2", tipo:"oferta", marcaTipo:"bn",
    brand:"B&N", eligibleForBnQuantityDiscount:false, cat:"oferta", destacado:true, fiestas:true, marca:"Bari&Nutrition",
    nombre:"Pack x2 Proteínas Whey",
    desc:"Oferta: llévate 2 Whey Protein de 1.5kg. 30g de proteína por servicio, sin gluten, sin lactosa y 0% azúcar.",
    incluye:"Whey Protein 1.5kg x2 · Sabores a elección: Vainilla o Chocolate",
    tags:["Oferta","30g proteína","Sin lactosa"],
    precio:520, precioN:560, ahorro:40,
    img: "img/oferta-2whey-limpia.jpg",
    seleccionSabor:[{label:"Whey Protein 1",sabores:["Vainilla","Chocolate"]},{label:"Whey Protein 2",sabores:["Vainilla","Chocolate"]}],
    uso:"Disolver 3 scoops (48g) en 250ml de agua o leche.", tn: tn.whey },

  /* Oferta de los multivitamínicos Bariatric Fusion.
     Actualizada el 04-09-2026: llegó el stock del sabor tropical,
     así que el pack ya deja elegir el sabor de cada frasco
     (seleccionSabor). Precios nuevos: S/280 la unidad y S/550 el
     pack de 2 (antes S/290 y S/560). */
  { id:"oferta3", tipo:"oferta", marcaTipo:"bf",
    brand:"Bariatric Fusion", eligibleForBnQuantityDiscount:false, cat:"oferta", destacado:true, marca:"Bariatric Fusion",
    nombre:"Pack x2 Multivitamínicos Bariatric Fusion",
    desc:"Llévate 2 envases del multivitamínico completo de Bariatric Fusion. 120 tabletas masticables cada uno: a razón de 1 al día, los dos envases cubren unos 8 meses de suplementación.",
    incluye:"Multivitamínico Completo — 120 tabletas x2 · Sabor bayas mixtas",
    tags:["240 tabletas en total","1 al día","Marca americana","Sin gluten"],
    precio:550, precioN:560, ahorro:10,
    img: "img/oferta-2fusion-bayas.jpg",   // 11-12-2026: antes oferta-2multivit-v2.jpg (1 tropical + 1 bayas)
    /* 11-12-2026: el tropical (bf1) está OCULTO. Para volver a ofrecerlo,
       agregar "Tropical" a las dos listas y al texto de incluye. */
    seleccionSabor:[{label:"Multivitamínico 1",sabores:["Bayas mixtas"]},{label:"Multivitamínico 2",sabores:["Bayas mixtas"]}],
    uso:"Vía oral. Adultos: 1 tableta masticable al día. No exceder la dosis recomendada.",
    tn: tn.bf_multivit },

  /* Oferta por cantidad del Whey Isolate de Nutrifath (10-09-2026).
     La unidad cuesta S/295; llevando 2 salen a S/290 cada una.
     Sabor neutro, así que no lleva seleccionSabor. */
  { id:"oferta4", tipo:"oferta", marcaTipo:"nf",
    brand:"Nutrifath", eligibleForBnQuantityDiscount:false, cat:"oferta", destacado:true, marca:"Nutrifath",
    nombre:"Pack x2 Whey Protein Isolate Nutrifath",
    desc:"Llévate 2 envases de 1000g del Whey Protein Isolate de Nutrifath Bariatric. Proteína aislada con vitaminas y minerales, sabor neutro: a razón de 1 porción al día, los dos envases cubren unos 80 días de suplementación.",
    incluye:"Whey Protein Isolate 1000g x2 · Sabor neutro",
    tags:["2000g en total","23g proteína","Sabor neutro","Sin lactosa"],
    precio:580, precioN:590, ahorro:10,
    img: "img/oferta-2nutrifath-v2.jpg",
    uso:"Vía oral. Adultos: 1 porción (25g, 1 cuchara) al día disuelta en 200-300ml de agua.",
    tn: tn.nf_isolate },

  /* Oferta por cantidad de GENO DEEP CARE ADVANCE (23-09-2026).
     La unidad cuesta S/180; llevando 2 salen S/350 (ahorro S/10).
     Desde el 29-10-2026 cada frasco se elige neutro (sp1) o chocolate (sp2). */
  { id:"oferta5", tipo:"oferta", marcaTipo:"sp",
    brand:"Safie Pharma", eligibleForBnQuantityDiscount:false, cat:"oferta", destacado:true, marca:"Safie Pharma",
    nombre:"Pack x2 GENO DEEP CARE ADVANCE",
    desc:"Llévate 2 frascos de 400 g de GENO DEEP CARE ADVANCE, proteína isolatada con micronutrientes, sabor neutro.",
    incluye:"GENO DEEP CARE ADVANCE 400 g x2 · Sabor neutro",
    tags:["800 g en total","Whey Isolate","Sabor neutro"],
    precio:350, precioN:360, ahorro:10,
    img: "img/oferta-2geno.jpg",   // 11-12-2026: antes oferta-2geno-mixto.jpg (neutro + chocolate)
    /* 11-12-2026: el chocolate (sp2) está OCULTO. Para volver a ofrecerlo,
       agregar "Chocolate" a las dos listas y devolver el texto de incluye/desc/tags. */
    seleccionSabor:[{label:"GENO DEEP CARE 1",sabores:["Neutro"]},{label:"GENO DEEP CARE 2",sabores:["Neutro"]}],
    uso:"Mezclar 2 cucharadas (20 g) en aproximadamente 200 ml de agua.",
    tn: tn.geno },

  /* Oferta por cantidad de READY-GDC (29-10-2026).
     La unidad cuesta S/199; llevando 2 salen a S/195 cada una (S/390).
     Cada botella se elige naranja (sp3) o neutro (sp4). */
  { id:"oferta7", tipo:"oferta", marcaTipo:"sp",
    brand:"Safie Pharma", eligibleForBnQuantityDiscount:false, cat:"oferta", destacado:true, marca:"Safie Pharma",
    nombre:"Pack x2 READY-GDC Proteína Líquida",
    desc:"Llévate 2 botellas de 1 L de READY-GDC, proteína líquida con 20 g de proteína y 4 g de L-arginina por cada 30 mL. Elige cada botella en sabor naranja o neutro.",
    incluye:"READY-GDC Proteína Líquida 1 L x2 · Sabores a elección: Naranja o Neutro",
    tags:["2 L en total","20g proteína","4g L-arginina","Naranja o neutro"],
    precio:390, precioN:398, ahorro:8,
    img: "img/oferta-2ready.jpg",
    seleccionSabor:[{label:"READY-GDC 1",sabores:["Naranja","Neutro"]},{label:"READY-GDC 2",sabores:["Naranja","Neutro"]}],
    uso:"Porción: 30 mL (1 medida). 33 porciones por botella.",
    tn: tn.ready },

  /* Oferta por cantidad de Nutranex D-Protin (26-10-2026).
     La unidad cuesta S/135; llevando 2 salen S/260 (ahorro S/10). */
  { id:"oferta6", oculto:true, tipo:"oferta", marcaTipo:"nx",
    brand:"Nutranex", eligibleForBnQuantityDiscount:false, cat:"oferta", destacado:true, marca:"Nutranex",
    nombre:"Pack x2 Nutranex D-Protin",
    desc:"Llévate 2 latas de 275 g de Nutranex D-Protin, proteína en polvo sabor neutro con doble fuente de proteínas: caseinato de calcio y proteína de suero de leche aislada.",
    incluye:"Nutranex D-Protin 275 g x2 · Sabor neutro",
    tags:["550 g en total","Doble fuente de proteínas","Sabor neutro","Sin azúcar"],
    precio:260, precioN:270, ahorro:10,
    img: "img/oferta-2nutranex.jpg",
    uso:"Sigue el modo de preparación indicado en la etiqueta de la lata." },

  /* =========================================================
     PACKS NAVIDAD 2026 (11-12-2026)
     ---------------------------------------------------------
     Precio fijo: NO suman para el descuento B&N ni se cruzan con
     las ofertas 2x (eligibleForBnQuantityDiscount:false).
     navidad:"bn"    -> sección "Packs Navidad"
     navidad:"mixto" -> sección "Packs con otras marcas"
     envioLimaGratis -> cuenta para el delivery gratis en Lima
                        (ver envioCampana más abajo)
     trasladoGratis  -> provincia sin traslado y embalaje
     hasta           -> desaparecen solos después de esa fecha.
     Si se agota un componente en el CRM, el pack se oculta solo.
     ========================================================= */
  { id:"nv1", navidad:"bn", hasta:CAMPANA_NAVIDAD_HASTA, tipo:"pack", marcaTipo:"bn",
    brand:"Bari&Nutrition", eligibleForBnQuantityDiscount:false, cat:"pack", marca:"Bari&Nutrition", trasladoGratis:true,
    nombre:"Pack Inicio",
    desc:"Para empezar la etapa líquida: 2 proteínas líquidas y fibra soluble.",
    incluye:"Proteína líquida x2 (sabores a elección) · Fibra soluble x1",
    tags:["Etapa líquida","20g proteína","Con fibra"],
    precio:430, precioN:485, ahorro:55,
    img: "img/navidad-inicio.jpg",
    seleccionSabor:[{label:"Proteína Líquida 1",sabores:["Maracumango","Fresa"]},{label:"Proteína Líquida 2",sabores:["Maracumango","Fresa"]}],
    uso:"Consulta las dosis en cada envase.", tn:null },
  { id:"nv2", navidad:"bn", hasta:CAMPANA_NAVIDAD_HASTA, tipo:"pack", marcaTipo:"bn",
    brand:"Bari&Nutrition", eligibleForBnQuantityDiscount:false, cat:"pack", marca:"Bari&Nutrition", envioLimaGratis:true, trasladoGratis:true,
    nombre:"Pack Recuperación",
    desc:"Proteína en polvo, multivitamínico y colágeno para tu recuperación.",
    incluye:"Proteína en polvo x1 (sabor a elección) · Gomitas multivitamínicas x1 · Colágeno hidrolizado x1",
    tags:["30g proteína","Vitaminas","Colágeno"],
    precio:540, precioN:580, ahorro:40,
    img: "img/navidad-recuperacion.jpg",
    seleccionSabor:[{label:"Proteína en Polvo",sabores:["Vainilla","Chocolate"]}],
    uso:"Consulta las dosis en cada envase.", tn:null },
  { id:"nv3", navidad:"bn", hasta:CAMPANA_NAVIDAD_HASTA, tipo:"pack", marcaTipo:"bn",
    brand:"Bari&Nutrition", eligibleForBnQuantityDiscount:false, cat:"pack", marca:"Bari&Nutrition", trasladoGratis:true,
    nombre:"Pack Cabello",
    desc:"Biotina, multivitamínico y colágeno para cabello, piel y uñas.",
    incluye:"Gomitas biotina x1 · Gomitas multivitamínicas x1 · Colágeno hidrolizado x1",
    tags:["Biotina","Vitaminas","Colágeno"],
    precio:410, precioN:450, ahorro:40,
    img: "img/navidad-cabello.jpg",
    uso:"Consulta las dosis en cada envase.", tn:null },
  { id:"nv4", navidad:"bn", hasta:CAMPANA_NAVIDAD_HASTA, tipo:"pack", marcaTipo:"bn",
    brand:"Bari&Nutrition", eligibleForBnQuantityDiscount:false, cat:"pack", marca:"Bari&Nutrition", envioLimaGratis:true, trasladoGratis:true,
    nombre:"Pack Vitalidad",
    desc:"Proteína en polvo con hierro y B12 para tu energía diaria.",
    incluye:"Proteína en polvo x1 (sabor a elección) · Gomitas hierro + vit C x1 · Gomitas B12 + ácido fólico x1",
    tags:["30g proteína","Hierro","B12"],
    precio:500, precioN:580, ahorro:80,
    img: "img/navidad-vitalidad.jpg",
    seleccionSabor:[{label:"Proteína en Polvo",sabores:["Vainilla","Chocolate"]}],
    uso:"Consulta las dosis en cada envase.", tn:null },
  { id:"nv5", navidad:"bn", hasta:CAMPANA_NAVIDAD_HASTA, tipo:"pack", marcaTipo:"bn",
    brand:"Bari&Nutrition", eligibleForBnQuantityDiscount:false, cat:"pack", marca:"Bari&Nutrition", envioLimaGratis:true, trasladoGratis:true,
    nombre:"Pack Completo",
    desc:"La suplementación completa: proteína, vitaminas, biotina, colágeno y fibra.",
    incluye:"Proteína en polvo x1 (sabor a elección) · Gomitas multivitamínicas x1 · Gomitas biotina x1 · Colágeno hidrolizado x1 · Fibra soluble x1",
    tags:["Proteína","Vitaminas","Colágeno","Fibra"],
    precio:760, precioN:815, ahorro:55,
    img: "img/navidad-completo.jpg",
    seleccionSabor:[{label:"Proteína en Polvo",sabores:["Vainilla","Chocolate"]}],
    uso:"Consulta las dosis en cada envase.", tn:null },
  { id:"nv6", navidad:"mixto", hasta:CAMPANA_NAVIDAD_HASTA, tipo:"pack", marcaTipo:"mix",
    brand:"Bariatric Fusion + Bari&Nutrition", eligibleForBnQuantityDiscount:false, cat:"pack", marca:"Bariatric Fusion + Bari&Nutrition", envioLimaGratis:true, trasladoGratis:true,
    nombre:"Pack Fusion Power",
    desc:"Multivitamínico Bariatric Fusion con proteína en polvo y colágeno B&N.",
    incluye:"Multivitamínico Bariatric Fusion bayas mixtas x1 · Proteína en polvo B&N x1 (sabor a elección) · Colágeno hidrolizado B&N x1",
    tags:["Multivitamínico","30g proteína","Colágeno"],
    precio:665, precioN:710, ahorro:45,
    img: "img/navidad-fusion-power.jpg",
    seleccionSabor:[{label:"Proteína en Polvo",sabores:["Vainilla","Chocolate"]}],
    uso:"Consulta las dosis en cada envase.", tn:null },
  { id:"nv7", navidad:"mixto", hasta:CAMPANA_NAVIDAD_HASTA, tipo:"pack", marcaTipo:"mix",
    brand:"Safie Pharma + Bari&Nutrition", eligibleForBnQuantityDiscount:false, cat:"pack", marca:"Safie Pharma + Bari&Nutrition",
    nombre:"Pack Doble Inicio",
    desc:"Dos proteínas líquidas de marcas distintas y fibra soluble.",
    incluye:"READY-GDC proteína líquida 1 L x1 (neutro o naranja) · Proteína líquida B&N x1 (sabor a elección) · Fibra soluble B&N x1",
    tags:["Etapa líquida","20g proteína","Con fibra"],
    precio:460, precioN:484, ahorro:24,
    img: "img/navidad-doble-inicio.jpg",
    seleccionSabor:[{label:"READY-GDC",sabores:["Neutro","Naranja"]},{label:"Proteína Líquida B&N",sabores:["Maracumango","Fresa"]}],
    uso:"Consulta las dosis en cada envase.", tn:null },
  { id:"nv8", navidad:"mixto", hasta:CAMPANA_NAVIDAD_HASTA, tipo:"pack", marcaTipo:"mix",
    brand:"Nutrifath + Bari&Nutrition", eligibleForBnQuantityDiscount:false, cat:"pack", marca:"Nutrifath + Bari&Nutrition", trasladoGratis:true,
    nombre:"Pack Neutra Plus",
    desc:"Proteína aislada sabor neutro con multivitamínico y B12.",
    incluye:"Whey Protein Isolate Nutrifath 1000g x1 · Gomitas multivitamínicas B&N x1 · Gomitas B12 + ácido fólico B&N x1",
    tags:["Sabor neutro","Vitaminas","B12"],
    precio:550, precioN:595, ahorro:45,
    img: "img/navidad-neutra-plus.jpg",
    uso:"Consulta las dosis en cada envase.", tn:null },
  { id:"nv9", navidad:"mixto", hasta:CAMPANA_NAVIDAD_HASTA, tipo:"pack", marcaTipo:"mix",
    brand:"Safie Pharma + Bari&Nutrition", eligibleForBnQuantityDiscount:false, cat:"pack", marca:"Safie Pharma + Bari&Nutrition", trasladoGratis:true,
    nombre:"Pack Cabello Pro",
    desc:"Proteína GENO DEEP CARE neutra con biotina y colágeno.",
    incluye:"GENO DEEP CARE ADVANCE 400 g neutro x1 · Gomitas biotina B&N x1 · Colágeno hidrolizado B&N x1",
    tags:["Proteína","Biotina","Colágeno"],
    precio:435, precioN:480, ahorro:45,
    img: "img/navidad-cabello-pro.jpg",
    uso:"Consulta las dosis en cada envase.", tn:null },

  // BARI&NUTRITION PACKS (OCULTOS desde el 11-12-2026)
  { id:"bp1", oculto:true, tipo:"pack", marcaTipo:"bn",
    brand:"B&N", eligibleForBnQuantityDiscount:false, cat:"pack", marca:"Bari&Nutrition",
    nombre:"Pack Proteína Líquida",
    desc:"Combinación ideal para la etapa de transición líquida.",
    incluye:"Proteína líquida x2 · Gomitas multivitamínicas x1 · Gomitas B12 + ácido fólico x1 · Fibra soluble x1",
    tags:["Alta proteína","Fácil absorción","Vitaminas esenciales"],
    precio:722, precioN:785, ahorro:63,
    img: "img/bn-pack-inicial.jpg",
    seleccionSabor:[{label:"Proteína Líquida 1",sabores:["Maracumango","Fresa"]},{label:"Proteína Líquida 2",sabores:["Maracumango","Fresa"]}],
    uso:"Consulta las dosis en cada envase.", tn:null },

  { id:"bp2", oculto:true, tipo:"pack", marcaTipo:"bn",
    brand:"B&N", eligibleForBnQuantityDiscount:false, cat:"pack", marca:"Bari&Nutrition",
    nombre:"Pack Proteína en Polvo + Vitaminas",
    desc:"Ideal cuando ya puedes consumir proteína en polvo. Cubre vitaminas y minerales esenciales.",
    incluye:"Proteína en polvo x1 · Gomitas multivitamínicas x1 · Gomitas hierro + vit C x1 · Gomitas B12 + ácido fólico x1",
    tags:["30g proteína","Hierro","Multivitamínico"],
    precio:672, precioN:730, ahorro:58,
    img: "img/bn-pack-polvo-vitaminas.jpg",
    seleccionSabor:[{label:"Proteína en Polvo (Whey)",sabores:["Vainilla","Chocolate"]}],
    uso:"Sigue el modo de uso de cada envase.", tn:null },

  { id:"bp3", oculto:true, tipo:"pack", marcaTipo:"bn",
    brand:"B&N", eligibleForBnQuantityDiscount:false, cat:"pack", marca:"Bari&Nutrition",
    nombre:"Pack Energía y Cabello",
    desc:"Para quienes experimentan pérdida de cabello y quieren reforzar biotina y hierro.",
    incluye:"Gomitas biotina x1 · Gomitas multivitamínicas x1 · Gomitas hierro + vit C x1 · Gomitas B12 + ácido fólico x1",
    tags:["Biotina 10,000 mcg","Hierro 45mg","Cabello y uñas"],
    precio:552, precioN:600, ahorro:48,
    img: "img/bn-pack-energia-cabello.jpg",
    uso:"Sigue el modo de uso de cada envase.", tn:null },

  { id:"bp4", oculto:true, tipo:"pack", marcaTipo:"bn",
    brand:"B&N", eligibleForBnQuantityDiscount:false, cat:"pack", destacado:true, marca:"Bari&Nutrition",
    nombre:"Pack Suplementación Completa",
    desc:"El pack más completo de Bari&Nutrition. Cubre proteína líquida, proteína en polvo, vitaminas, hierro, biotina y fibra.",
    incluye:"Proteína líquida x1 · Proteína en polvo x1 · Gomitas biotina x1 · Gomitas multivitamínicas x1 · Gomitas hierro + vit C x1 · Gomitas B12 + ácido fólico x1 · Fibra soluble x1",
    tags:["7 productos","Ahorro máximo","Todo en uno"],
    precio:1060, precioN:1165, ahorro:105,
    img: "img/bn-pack-suplementacion-completa.jpg",
    seleccionSabor:[{label:"Proteína Líquida",sabores:["Maracumango","Fresa"]},{label:"Proteína en Polvo (Whey)",sabores:["Vainilla","Chocolate"]}],
    uso:"Sigue el modo de uso de cada envase.", tn:null },

  // LVL DRINK PACKS
  { id:"lp1", oculto:true, tipo:"pack", marcaTipo:"lvl",
    brand:"LVL Drink", eligibleForBnQuantityDiscount:false, cat:"pack", destacado:true, marca:"LVL Drink",
    nombre:"Pack Completo LVL",
    desc:"El pack más completo de LVL Drink. Proteína, colágeno y fibra en un solo pedido.",
    incluye:"Proteína en Polvo 1kg (sabor a elegir) · Colágeno Hidrolizado 500g · Fibra Manzana Verde 200g",
    tags:["3 productos","27g proteína","Apto bariátrico"],
    precio:389, precioN:397, ahorro:8,
    img: LVL+"pack-completo.jpg",
    seleccionSabor:[{label:"Proteína en Polvo HIGH ISO",sabores:["Vainilla","Chocolate"]}],
    uso:"Consulta las dosis individuales en cada envase.", tn:null },

  { id:"lp2", oculto:true, tipo:"pack", marcaTipo:"lvl",
    brand:"LVL Drink", eligibleForBnQuantityDiscount:false, cat:"pack", marca:"LVL Drink",
    nombre:"Pack Proteína + Colágeno",
    desc:"Proteína en Polvo HIGH ISO + Colágeno Hidrolizado SKINFINITY.",
    incluye:"Proteína en Polvo 1kg (sabor a elegir) · Colágeno Hidrolizado 500g",
    tags:["2 productos","27g proteína","10,000 mcg biotina"],
    precio:309, precioN:318, ahorro:9,
    img: LVL+"pack-prot-colageno.jpg",
    seleccionSabor:[{label:"Proteína en Polvo HIGH ISO",sabores:["Vainilla","Chocolate"]}],
    uso:"Consulta las dosis individuales en cada envase.", tn:null },

  { id:"lp3", oculto:true, tipo:"pack", marcaTipo:"lvl",
    brand:"LVL Drink", eligibleForBnQuantityDiscount:false, cat:"pack", marca:"LVL Drink",
    nombre:"Pack Proteína + Fibra",
    desc:"Proteína en Polvo HIGH ISO + Fibra Manzana Verde.",
    incluye:"Proteína en Polvo 1kg (sabor a elegir) · Fibra Manzana Verde 200g",
    tags:["2 productos","27g proteína","6g fibra"],
    precio:269, precioN:288, ahorro:19,
    img: LVL+"pack-prot-fibra.jpg",
    seleccionSabor:[{label:"Proteína en Polvo HIGH ISO",sabores:["Vainilla","Chocolate"]}],
    uso:"Consulta las dosis individuales en cada envase.", tn:null },

  { id:"lp4", oculto:true, tipo:"pack", marcaTipo:"lvl",
    brand:"LVL Drink", eligibleForBnQuantityDiscount:false, cat:"pack", marca:"LVL Drink",
    nombre:"Pack Colágeno + Fibra",
    desc:"Colágeno Hidrolizado SKINFINITY + Fibra Manzana Verde.",
    incluye:"Colágeno Hidrolizado 500g · Fibra Manzana Verde 200g",
    tags:["2 productos","10,000 mcg biotina","6g fibra"],
    precio:179, precioN:188, ahorro:9,
    img: LVL+"pack-colageno-fibra.jpg",
    uso:"Consulta las dosis individuales en cada envase.", tn:null },

  { id:"lp5", oculto:true, tipo:"pack", marcaTipo:"lvl",
    brand:"LVL Drink", eligibleForBnQuantityDiscount:false, cat:"pack", marca:"LVL Drink",
    nombre:"Pack Doble Fibra",
    desc:"Dos potes de Fibra Manzana Verde. Ideal para el cuidado intestinal.",
    incluye:"Fibra Manzana Verde x2 (200g c/u)",
    tags:["400g en total","6g fibra","Tránsito intestinal"],
    precio:149, precioN:158, ahorro:9,
    img: LVL+"pack-doble-fibra.jpg",
    uso:"Disolver 1 scoop (10g) en 250ml de agua al día.", tn:null },

  { id:"lp6", oculto:true, tipo:"pack", marcaTipo:"lvl",
    brand:"LVL Drink", eligibleForBnQuantityDiscount:false, cat:"pack", marca:"LVL Drink",
    nombre:"Pack Doble Colágeno",
    desc:"Dos potes de Colágeno Hidrolizado SKINFINITY.",
    incluye:"Colágeno Hidrolizado x2 (500g c/u)",
    tags:["1kg en total","10,000 mcg biotina","Piel y cabello"],
    precio:209, precioN:218, ahorro:9,
    img: LVL+"pack-doble-colageno.jpg",
    uso:"Disolver 1 scoop (12g) en 250ml de agua al día.", tn:null },

  { id:"lp7", oculto:true, tipo:"pack", marcaTipo:"lvl",
    brand:"LVL Drink", eligibleForBnQuantityDiscount:false, cat:"pack", marca:"LVL Drink",
    nombre:"Pack 2 Proteínas",
    desc:"Proteína Chocolate + Proteína Vainilla. Ambos sabores para variar.",
    incluye:"Proteína Chocolate 1kg · Proteína Vainilla 1kg",
    tags:["2kg en total","Ambos sabores","27g proteína"],
    precio:399, precioN:418, ahorro:19,
    img: LVL+"pack-2proteinas.jpg",
    uso:"Disolver 1 scoop (40g) en 250ml de agua al día.", tn:null },

  /* Packs LVL que faltaban, agregados el 16-09-2026.
     ---------------------------------------------------------
     Solo entraron los que no se podían pedir ya: lp1, lp2 y lp3
     traen seleccionSabor, así que la versión vainilla de esos packs
     se pide desde ahí mismo y no hace falta duplicarlos. Lo que sí
     faltaba: los dos del MISMO sabor por duplicado y el Pack Mini. */
  { id:"lp8", oculto:true, tipo:"pack", marcaTipo:"lvl",
    brand:"LVL Drink", eligibleForBnQuantityDiscount:false, cat:"pack", marca:"LVL Drink",
    nombre:"Pack Doble Proteína Chocolate",
    desc:"Dos envases de Proteína en Polvo HIGH ISO sabor chocolate, 1kg cada uno.",
    incluye:"Proteína Chocolate 1kg x2",
    tags:["2kg en total","27g proteína","100% cacao"],
    precio:399, precioN:418, ahorro:19,
    img: LVL+"pack-doble-choco.jpg",
    uso:"Disolver 1 scoop (40g) en 250ml de agua al día.", tn: tn.lvl_pro },

  { id:"lp9", oculto:true, tipo:"pack", marcaTipo:"lvl",
    brand:"LVL Drink", eligibleForBnQuantityDiscount:false, cat:"pack", marca:"LVL Drink",
    nombre:"Pack Doble Proteína Vainilla",
    desc:"Dos envases de Proteína en Polvo HIGH ISO sabor vainilla, 1kg cada uno.",
    incluye:"Proteína Vainilla 1kg x2",
    tags:["2kg en total","27g proteína","Stevia natural"],
    precio:399, precioN:418, ahorro:19,
    img: LVL+"pack-doble-vainilla.jpg",
    uso:"Disolver 1 scoop (40g) en 250ml de agua al día.", tn: tn.lvl_pro },

  /* El único cuyo precioN viene del fabricante: es un muestrario de
     presentaciones chicas y no hay un equivalente suelto que sumar. */
  { id:"lp11", oculto:true, tipo:"pack", marcaTipo:"lvl",
    brand:"LVL Drink", eligibleForBnQuantityDiscount:false, cat:"pack", marca:"LVL Drink",
    nombre:"Pack Mini LVL",
    desc:"Presentaciones mini de los suplementos LVL, para probar los sabores antes de decidirse por el envase grande. Sin azúcar añadida, endulzados con stevia.",
    incluye:"Presentaciones mini de los suplementos LVL Drink",
    tags:["Para probar","Varios sabores","Sin azúcar añadida"],
    precio:89, precioN:169, ahorro:80,
    img: LVL+"pack-mini.jpg",
    uso:"Cada presentación trae su propia indicación en el envase.", tn:null },

  // BARI&NUTRITION INDIVIDUALES
  { id:"bi1", tipo:"bn", marcaTipo:"bn",
    brand:"B&N", eligibleForBnQuantityDiscount:true, cat:"proteina", subcat:"polvo", destacado:true, marca:"Bari&Nutrition",
    sabores:["Vainilla","Chocolate"], saborPredeterminado:"Vainilla",
    nombre:"Whey Protein Vainilla 1.5kg",
    desc:"Proteína en polvo hidrolizada a base de suero de leche deslactosada. 30g de proteína por servicio. Enriquecida con vitaminas y minerales.",
    tags:["30g proteína","Sin gluten","Sin lactosa","Con biotina","0% azúcar"],
    precio:280,
    img: BN+"whey-vainilla.jpg",
    galeria: [BN+"whey-vainilla.jpg", "img/tn-whey-vainilla.jpg"],
    uso:"Disolver 3 scoops (48g) en 250ml de agua o leche. Consumir preferentemente como suplemento proteico según indicación médica.",
    tn: tn.whey },

  { id:"bi2", tipo:"bn", marcaTipo:"bn",
    brand:"B&N", eligibleForBnQuantityDiscount:true, cat:"proteina", subcat:"polvo", marca:"Bari&Nutrition",
    sabores:["Vainilla","Chocolate"], saborPredeterminado:"Chocolate",
    nombre:"Whey Protein Chocolate 1.5kg",
    desc:"Proteína en polvo hidrolizada a base de suero de leche deslactosada. 30g de proteína por servicio. Enriquecida con vitaminas y minerales.",
    tags:["30g proteína","Sin gluten","Sin lactosa","Con biotina","0% azúcar"],
    precio:280,
    img: BN+"whey-chocolate.jpg",
    /* Misma tabla nutricional que la de vainilla: los valores son
       los mismos para los dos sabores (confirmado por Zona
       Bariátrica). Por eso el archivo se llama "-vainilla". */
    galeria: [BN+"whey-chocolate.jpg", "img/tn-whey-vainilla.jpg"],
    uso:"Disolver 3 scoops (48g) en 250ml de agua o leche.",
    tn: tn.whey },

  { id:"bi3", tipo:"bn", marcaTipo:"bn",
    brand:"B&N", eligibleForBnQuantityDiscount:true, cat:"proteina", subcat:"liquida", destacado:true, marca:"Bari&Nutrition",
    sabores:["Fresa","Maracumango"], saborPredeterminado:"Fresa",
    nombre:"Liquid Protein Fresa 1LT",
    desc:"Proteína líquida lista para consumir. 20g de proteína por porción de 30ml. Sin lactosa, 0% azúcar. Enriquecida con fibra, aminoácidos, vitaminas y minerales.",
    tags:["20g proteína","Sin lactosa","0% azúcar","Lista para tomar","50mg hierro"],
    precio:200,
    img: BN+"liquid-fresa.jpg",
    galeria: [BN+"liquid-fresa.jpg", "img/tn-liquid-protein.jpg"],
    uso:"Tomar 30ml por porción. Hasta 33 porciones por envase de 1 litro.",
    tn: tn.liquid },

  { id:"bi4", tipo:"bn", marcaTipo:"bn",
    brand:"B&N", eligibleForBnQuantityDiscount:true, cat:"proteina", subcat:"liquida", destacado:true, marca:"Bari&Nutrition",
    sabores:["Maracumango","Fresa"], saborPredeterminado:"Maracumango",
    nombre:"Liquid Protein Maracumango 1LT",
    desc:"Proteína líquida lista para consumir. 20g de proteína por porción de 30ml. Sin lactosa, 0% azúcar. Enriquecida con fibra, aminoácidos, vitaminas y minerales.",
    tags:["20g proteína","Sin lactosa","0% azúcar","Lista para tomar","50mg hierro"],
    precio:200,
    img: BN+"liquid-maracumango.jpg",
    galeria: [BN+"liquid-maracumango.jpg", "img/tn-liquid-protein.jpg"],
    uso:"Tomar 30ml por porción. Hasta 33 porciones por envase de 1 litro.",
    tn: tn.liquid },

  { id:"bi5", tipo:"bn", marcaTipo:"bn",
    brand:"B&N", eligibleForBnQuantityDiscount:true, cat:"vitaminas", subcat:"biotina", formato:"gomitas", destacado:true, marca:"Bari&Nutrition",
    nombre:"Gomitas Biotina 10,000mcg — 90 und",
    desc:"Gomitas de glicerina sabor durazno. 10,000 mcg de biotina por porción. Apoya la salud del cabello, piel y uñas. Sin azúcares añadidos, sin colorantes artificiales.",
    tags:["10,000 mcg biotina","Sabor durazno","Sin azúcares","Sin colorantes"],
    precio:150,
    img: BN+"gomita-biotina.jpg",
    galeria: [BN+"gomita-biotina.jpg", "img/tn-biotina.jpg"],
    uso:"2 gomitas al día, preferiblemente con una comida. No exceda la dosis recomendada.",
    tn: tn.biotina },

  { id:"bi6", tipo:"bn", marcaTipo:"bn",
    brand:"B&N", eligibleForBnQuantityDiscount:true, cat:"vitaminas", subcat:"hierro", formato:"gomitas", marca:"Bari&Nutrition",
    nombre:"Gomitas Hierro 45mg + Vitamina C — 90 und",
    desc:"Gomitas de gelatina sabor naranja. 45mg de hierro (250% VD) + 60mg de vitamina C. La vitamina C potencia la absorción del hierro.",
    tags:["45mg hierro","Vitamina C 60mg","250% VD","Sabor naranja","Sin azúcares"],
    precio:150,
    img: BN+"gomita-hierro.jpg",
    galeria: [BN+"gomita-hierro.jpg", "img/tn-hierro.jpg"],
    uso:"1 gomita masticable al día. Vía oral.",
    tn: tn.hierro },

  { id:"bi7", tipo:"bn", marcaTipo:"bn",
    brand:"B&N", eligibleForBnQuantityDiscount:true, cat:"vitaminas", subcat:"multivit", formato:"gomitas", marca:"Bari&Nutrition",
    nombre:"Gomitas Multivitamínico — 120 und",
    desc:"Gomitas multisabor con 23 vitaminas y minerales esenciales. Fórmula completa para cubrir los requerimientos nutricionales post-quirúrgicos.",
    tags:["23 vitaminas y minerales","Multisabor","Sin azúcares","Sin colorantes"],
    precio:150,
    img: BN+"gomita-multivit.jpg",
    galeria: [BN+"gomita-multivit.jpg", "img/tn-multivitaminico.jpg"],
    uso:"4 gomitas al día.",
    tn: tn.multivit },

  { id:"bi8", tipo:"bn", marcaTipo:"bn",
    brand:"B&N", eligibleForBnQuantityDiscount:true, cat:"vitaminas", subcat:"b12", formato:"gomitas", destacado:true, marca:"Bari&Nutrition",
    nombre:"Gomitas B12 + Ácido Fólico — 90 und",
    desc:"Gomitas sabor piña. 1,000 mcg de vitamina B12 como metilcobalamina (41,667% VD) + ácido fólico. Esencial en el post-operatorio bariátrico.",
    tags:["1,000 mcg B12","41,667% VD","Ácido fólico","Sabor piña","Sin azúcares"],
    precio:150,
    img: BN+"gomita-b12.jpg",
    galeria: [BN+"gomita-b12.jpg", "img/tn-b12.jpg"],
    uso:"3 gomitas masticables al día.",
    tn: tn.b12 },

  { id:"bi9", tipo:"bn", marcaTipo:"bn",
    brand:"B&N", eligibleForBnQuantityDiscount:true, cat:"colageno", subcat:"fibra", marca:"Bari&Nutrition",
    nombre:"Fibra Soluble 320g",
    desc:"Fibra soluble a base de maíz, de origen francés. Rápida absorción. Ayuda en el tratamiento del estreñimiento y mantiene la regularidad intestinal.",
    tags:["Base de maíz","Origen francés","Rápida absorción","Sin azúcar","64 servicios"],
    precio:85,
    img: BN+"fibra.jpg",
    galeria: [BN+"fibra.jpg", "img/tn-fibra.jpg"],
    uso:"1 scoop (5 g) disuelto en 250 ml de agua, una vez al día.",
    tn: tn.fibra_bn },

  /* Alta del 11-09-2026. Colageno propio de B&N (el otro colageno
     del catalogo es el SKINFINITY de LVL, otra marca y otro precio).
     Sin tabla nutricional todavia: falta la foto de la etiqueta, por
     eso no lleva "tn" ni "galeria". Tampoco tiene ficha propia
     (/producto/...) hasta tener esos datos. */
  { id:"bi10", tipo:"bn", marcaTipo:"bn",
    brand:"B&N", eligibleForBnQuantityDiscount:true, cat:"colageno", subcat:"colageno", marca:"Bari&Nutrition",
    nombre:"Colágeno Hidrolizado 500g",
    desc:"Colágeno hidrolizado en polvo enriquecido con calcio y vitamina D. Sabor arándano, de rápida absorción. Según su etiqueta, contribuye a fortalecer las articulaciones y el sistema óseo, y es un antioxidante natural.",
    tags:["Con calcio + vitamina D","Sabor arándano","Rápida absorción","500g"],
    precio:150,
    img: BN+"colageno.jpg",
    galeria: [BN+"colageno.jpg", "img/tn-colageno-bn.jpg"],
    uso:"1 scoop (10 g) al día.",
    tn: tn.colageno_bn },

  // LVL DRINK INDIVIDUALES
  { id:"li1", tipo:"lvl", marcaTipo:"lvl",
    brand:"LVL Drink", eligibleForBnQuantityDiscount:false, cat:"proteina", subcat:"polvo", destacado:true, marca:"LVL Drink",
    sabores:["Vainilla","Chocolate"], saborPredeterminado:"Vainilla",
    nombre:"Proteína Vainilla HIGH ISO 1kg",
    desc:"Proteína concentrada de suero de leche (WPC). 27g de proteína por porción. Endulzada con stevia natural, sin azúcares añadidos, sin gluten. Apta para nutrición bariátrica.",
    tags:["27g proteína","Stevia natural","Sin gluten","Sin azúcares","Apto bariátrico"],
    precio:209,
    img: LVL+"proteina-vainilla.jpg",
    galeria: [LVL+"proteina-vainilla.jpg", "img/tn-lvl-proteina-vainilla.jpg"],
    uso:"Disolver 1 scoop (40g) en 250ml de agua. Consumir una vez al día.",
    tn: tn.lvl_pro },

  { id:"li2", tipo:"lvl", marcaTipo:"lvl",
    brand:"LVL Drink", eligibleForBnQuantityDiscount:false, cat:"proteina", subcat:"polvo", destacado:true, marca:"LVL Drink",
    sabores:["Vainilla","Chocolate"], saborPredeterminado:"Chocolate",
    nombre:"Proteína Chocolate HIGH ISO 1kg",
    desc:"Proteína concentrada de suero de leche (WPC). 27g de proteína por porción. Sabor a chocolate 100% cacao, endulzado con stevia natural. Sin azúcares añadidos, sin gluten.",
    tags:["27g proteína","100% cacao","Stevia natural","Sin gluten","Apto bariátrico"],
    precio:209,
    img: LVL+"proteina-chocolate.jpg",
    galeria: [LVL+"proteina-chocolate.jpg", "img/tn-lvl-proteina-chocolate.jpg"],
    uso:"Disolver 1 scoop (40g) en 250ml de agua. Consumir una vez al día.",
    tn: tn.lvl_pro },

  { id:"li3", tipo:"lvl", marcaTipo:"lvl",
    brand:"LVL Drink", eligibleForBnQuantityDiscount:false, cat:"colageno", subcat:"colageno", marca:"LVL Drink",
    nombre:"Colágeno SKINFINITY 500g",
    desc:"Colágeno hidrolizado con camu camu, arándano y 10,000 mcg de biotina. Para el cuidado de piel, cabello y uñas. Sabor natural arándano, sin azúcares añadidos.",
    tags:["9g colágeno","10,000 mcg biotina","Camu camu","Sabor arándano","Apto bariátrico"],
    precio:109,
    img: LVL+"colageno.jpg",
    galeria: [LVL+"colageno.jpg", "img/tn-lvl-colageno.jpg"],
    uso:"Disolver 1 scoop (12g) en 250ml de agua al día. Se recomienda consumir en ayunas o antes de acostarse.",
    tn: tn.lvl_col },

  { id:"li4", tipo:"lvl", marcaTipo:"lvl",
    brand:"LVL Drink", eligibleForBnQuantityDiscount:false, cat:"colageno", subcat:"fibra", marca:"LVL Drink",
    nombre:"Fibra GET OUT Manzana Verde 200g",
    desc:"Fibra natural de inulina. Mejora la digestión, promueve la salud intestinal y favorece la sensación de saciedad. Sabor manzana verde, sin azúcares añadidos.",
    tags:["6g fibra","Fibra inulina","Sabor manzana verde","Sin azúcares","Apto bariátrico"],
    precio:79,
    img: LVL+"fibra.jpg",
    galeria: [LVL+"fibra.jpg", "img/tn-lvl-fibra.jpg"],
    uso:"Disolver 1 scoop (10g) en 250ml de agua al día.",
    tn: tn.lvl_fib },

  /* BARIATRIC FUSION — actualizado el 04-09-2026.
     ---------------------------------------------------------
     Los DOS sabores están a la venta a S/280 cada uno (antes
     S/290). El tropical (bf1) ya llegó al stock: se le quitó
     "proximamente:true" y se le puso precio, así que entra al
     carrito como cualquier otro producto.

     Si algún sabor se queda sin stock: borrar su línea "precio"
     y poner "proximamente:true". La función sinPrecio() de
     index.html lo detecta sola y muestra "Próximamente" con un
     botón de aviso por WhatsApp en lugar del de agregar.

     La tabla nutricional (tn.bf_multivit) es la misma para los
     dos: cambia el sabor, no la fórmula. */
  { id:"bf1", oculto:true, tipo:"bf", marcaTipo:"bf",
    brand:"Bariatric Fusion", eligibleForBnQuantityDiscount:false, cat:"vitaminas", subcat:"multivit", formato:"tabletas", marca:"Bariatric Fusion",
    nombre:"Multivitamínico Completo Tropical — 120 tabletas",
    desc:"Multivitamínico completo en tabletas masticables, sabor tropical. Envase de 120 tabletas de Bariatric Fusion, marca estadounidense especializada en pacientes bariátricos. Una tableta al día cubre el perfil completo de vitaminas y minerales.",
    tags:["120 tabletas","Masticables","Sabor tropical","1 al día","Sin gluten"],
    precio:280,
    img: BF+"multivit-tropical.jpg",
    galeria: [BF+"multivit-tropical.jpg", "img/tn-bf-multivit.jpg"],
    uso:"Vía oral. Adultos: 1 tableta masticable al día. No exceder la dosis recomendada.",
    tn: tn.bf_multivit },

  { id:"bf2", tipo:"bf", marcaTipo:"bf",
    brand:"Bariatric Fusion", eligibleForBnQuantityDiscount:false, cat:"vitaminas", subcat:"multivit", formato:"tabletas", destacado:true, marca:"Bariatric Fusion",
    nombre:"Multivitamínico Completo Bayas Mixtas — 120 tabletas",
    desc:"Multivitamínico completo en tabletas masticables, sabor bayas mixtas. Envase de 120 tabletas de Bariatric Fusion, marca estadounidense especializada en pacientes bariátricos. Una tableta al día cubre el perfil completo de vitaminas y minerales.",
    tags:["120 tabletas","Masticables","Sabor bayas mixtas","1 al día","Sin gluten"],
    precio:280,
    img: BF+"multivit-bayas.jpg",
    galeria: [BF+"multivit-bayas.jpg", "img/tn-bf-multivit.jpg"],
    uso:"Vía oral. Adultos: 1 tableta masticable al día. No exceder la dosis recomendada.",
    tn: tn.bf_multivit },

  // NUTRIFATH
  /* Alta del 10-09-2026. Marca nueva en la tienda: Nutrifath.
     Sabor neutro (sin sabores a elegir) y no participa del
     descuento por cantidad de B&N — su oferta por cantidad es
     el pack x2 (oferta4). */
  { id:"nf1", tipo:"nf", marcaTipo:"nf",
    brand:"Nutrifath", eligibleForBnQuantityDiscount:false, cat:"proteina", subcat:"polvo", destacado:true, marca:"Nutrifath",
    nombre:"Whey Protein Isolate 1000g — Sabor Neutro",
    desc:"Proteína aislada de suero (Whey Protein Isolate) con 23g de proteína por porción de 25g, enriquecida con vitaminas y minerales. Sabor neutro: se mezcla con agua o se suma a cualquier preparación sin cambiarle el gusto.",
    tags:["23g proteína","Sabor neutro","Sin lactosa","Sin gluten","0% azúcar"],
    precio:295,
    img: NF+"whey-isolate-v2.jpg",
    galeria: [NF+"whey-isolate-v2.jpg", "img/tn-nutrifath.jpg"],
    uso:"Vía oral. Adultos: 1 porción (25g, 1 cuchara) al día disuelta en 200-300ml de agua.",
    tn: tn.nf_isolate },

  // SAFIE PHARMA
  /* Alta del 23-09-2026. Marca nueva en la tienda: Safie Pharma.
     No participa del descuento por cantidad de B&N — su oferta por
     cantidad es el pack x2 (oferta5). */
  { id:"sp1", tipo:"sp", marcaTipo:"sp",
    brand:"Safie Pharma", eligibleForBnQuantityDiscount:false, cat:"proteina", subcat:"polvo", destacado:true, marca:"Safie Pharma",
    nombre:"GENO DEEP CARE ADVANCE – Proteína Bariátrica 400 g — Sabor Neutro",
    desc:"Proteína especializada con Whey Isolate, colágeno hidrolizado y micronutrientes: 19 g de proteína por porción de 20 g. Complementa la alimentación de personas con mayor requerimiento proteico, incluyendo pacientes bariátricos.",
    tags:["19g proteína","Whey Isolate","Colágeno hidrolizado","Sabor neutro","0g azúcar"],
    precio:180,
    img: SP+"geno-frente.jpg",
    galeria: [SP+"geno-frente.jpg", "img/tn-geno.jpg"],
    uso:"Mezclar 2 cucharadas (20 g) en aproximadamente 200 ml de agua.",
    tn: tn.geno },

  /* Alta del 29-10-2026: GENO DEEP CARE ADVANCE sabor chocolate. En el CRM
     es GEN-P-CH. Su etiqueta es distinta a la del neutro (porción de 40 g,
     10 porciones). El pack x2 (oferta5) sigue siendo solo del neutro. */
  { id:"sp2", oculto:true, tipo:"sp", marcaTipo:"sp",
    brand:"Safie Pharma", eligibleForBnQuantityDiscount:false, cat:"proteina", subcat:"polvo", destacado:true, marca:"Safie Pharma",
    nombre:"GENO DEEP CARE ADVANCE – Proteína Bariátrica 400 g — Sabor Chocolate",
    desc:"Proteína isolatada con micronutrientes, sabor chocolate endulzado con stevia: 39.5 g de proteína por porción de 40 g. Sin azúcar, sin lactosa y sin gluten. Complementa la alimentación de personas con mayor requerimiento proteico, incluyendo pacientes bariátricos.",
    tags:["39.5g proteína","15g arginina","Sabor chocolate","0g azúcar","Sin lactosa"],
    precio:180,
    img: SP+"geno-chocolate-frente.jpg",
    galeria: [SP+"geno-chocolate-frente.jpg", SP+"geno-chocolate-posterior.jpg"],
    uso:"Porción: 40 g (4 scoops). 10 porciones por envase.",
    tn: tn.geno_chocolate },

  /* Alta del 29-10-2026: READY-GDC proteína líquida 1 L (Safie Pharma).
     En el CRM es RG-PL-NA (naranja) y RG-PL-NE (neutro). Las dos usan la
     misma foto (la etiqueta es igual). Pack x2 en oferta7. */
  { id:"sp3", tipo:"sp", marcaTipo:"sp",
    brand:"Safie Pharma", eligibleForBnQuantityDiscount:false, cat:"proteina", subcat:"liquida", destacado:true, marca:"Safie Pharma",
    nombre:"READY-GDC Proteína Líquida 1 L — Sabor Naranja",
    desc:"Proteína líquida lista para tomar: 20 g de proteína y 4 g de L-arginina por cada 30 mL, con colágeno hidrolizado, vitaminas C, D3, B1 y B6, zinc y magnesio. Sin azúcar, sin grasa, sin gluten y sin lactosa.",
    tags:["20g proteína","4g L-arginina","Sabor naranja","Sin azúcar","Sin lactosa"],
    precio:199,
    img: SP+"ready-frente.jpg",
    galeria: [SP+"ready-frente.jpg", SP+"ready-posterior.jpg"],
    uso:"Porción: 30 mL (1 medida). 33 porciones por botella.",
    tn: tn.ready },

  { id:"sp4", tipo:"sp", marcaTipo:"sp",
    brand:"Safie Pharma", eligibleForBnQuantityDiscount:false, cat:"proteina", subcat:"liquida", destacado:true, marca:"Safie Pharma",
    nombre:"READY-GDC Proteína Líquida 1 L — Sabor Neutro",
    desc:"Proteína líquida lista para tomar: 20 g de proteína y 4 g de L-arginina por cada 30 mL, con colágeno hidrolizado, vitaminas C, D3, B1 y B6, zinc y magnesio. Sin azúcar, sin grasa, sin gluten y sin lactosa.",
    tags:["20g proteína","4g L-arginina","Sabor neutro","Sin azúcar","Sin lactosa"],
    precio:199,
    img: SP+"ready-frente.jpg",
    galeria: [SP+"ready-frente.jpg", SP+"ready-neutro-posterior.jpg"],
    uso:"Porción: 30 mL (1 vaso). 33 porciones por botella.",
    tn: tn.ready_neutro },

  // NUTRANEX
  /* Alta del 26-10-2026. Marca nueva en la tienda: Nutranex.
     En el CRM es NDP-PP-NE. Sabor neutro y no participa del
     descuento por cantidad de B&N — su oferta por cantidad es
     el pack x2 (oferta6). Falta la tabla nutricional (foto de
     la parte de atrás de la lata) para completar uso y tn. */
  { id:"nx1", oculto:true, tipo:"nx", marcaTipo:"nx",
    brand:"Nutranex", eligibleForBnQuantityDiscount:false, cat:"proteina", subcat:"polvo", destacado:true, marca:"Nutranex",
    nombre:"Nutranex D-Protin 275 g — Sabor Neutro",
    desc:"Proteína en polvo con doble fuente de proteínas: caseinato de calcio y proteína de suero de leche aislada, con 18 aminoácidos y antioxidante. Sabor neutro, libre de gluten, azúcar y grasas, y sin preservantes.",
    tags:["Doble fuente de proteínas","18 aminoácidos","Sabor neutro","Sin azúcar","Sin gluten"],
    precio:135,
    img: NX+"dprotin-frente.jpg",
    galeria: [NX+"dprotin-frente.jpg"],
    uso:"Sigue el modo de preparación indicado en la etiqueta de la lata." }
];

/* =========================================================
   OCULTOS Y FIN DE CAMPAÑA (11-12-2026)
   ---------------------------------------------------------
   Un producto con "oculto:true" sigue escrito arriba (no se
   borra) pero se saca de la lista: no se ve en la tienda, ni en
   /catalogo, ni Zoe lo ofrece, y el cobro con tarjeta lo rechaza.
   Para volver a mostrarlo basta con quitarle "oculto:true".
   Lo mismo con los packs de campaña pasada su fecha "hasta".
   ========================================================= */
const HOY_LIMA = new Date(Date.now() - 5 * 3600 * 1000).toISOString().slice(0, 10);
for (let i = productos.length - 1; i >= 0; i--) {
  const p = productos[i];
  if (p.oculto || (p.hasta && HOY_LIMA > p.hasta)) productos.splice(i, 1);
}

/* ENVÍO DE LA CAMPAÑA NAVIDAD — la usan la tienda, /pedido y el
   cobro con tarjeta (función izipay), así cobran lo mismo.
   - Lima: delivery S/0 si el carrito tiene SOLO packs con
     envioLimaGratis (Recuperación, Vitalidad, Completo, Fusion
     Power) y suma más de S/500.
   - Provincia: traslado y embalaje S/0 si hay al menos un pack
     con trasladoGratis (todos menos Doble Inicio).
   items = [{ id, qty }] */
function envioCampana(items) {
  const lista = (items || []).map(i => ({ p: productos.find(x => x.id === i.id), qty: Number(i.qty) || 0 }))
    .filter(x => x.p && x.qty > 0);
  if (!lista.length) return { deliveryGratis: false, trasladoGratis: false };
  const total = lista.reduce((s, x) => s + x.p.precio * x.qty, 0);
  return {
    deliveryGratis: lista.every(x => x.p.envioLimaGratis) && total > 500,
    trasladoGratis: lista.some(x => x.p.trasladoGratis)
  };
}

/* =========================================================
   REGLAS COMERCIALES POR PRODUCTO
   ---------------------------------------------------------
   Dos propiedades por producto mandan sobre el descuento por
   cantidad de Bari&Nutrition (ver DESCUENTO_BN en index.html):

     brand                        -> marca comercial
     eligibleForBnQuantityDiscount -> si suma para el descuento

   Solo los INDIVIDUALES B&N suman. Los packs y las ofertas 2x
   ya traen su propio precio especial, y las otras marcas
   (LVL Drink, Bariatric Fusion) no participan.

   Esta red de seguridad rellena las dos propiedades si algún
   producto nuevo se agrega sin ellas, para que nunca quede un
   producto sin regla. Si las pones a mano en el producto,
   mandan las tuyas. */
productos.forEach(p => {
  if (p.brand === undefined) {
    p.brand = { bn: 'B&N', lvl: 'LVL Drink', bf: 'Bariatric Fusion' }[p.marcaTipo] || p.marca;
  }
  if (p.eligibleForBnQuantityDiscount === undefined) {
    p.eligibleForBnQuantityDiscount = (p.marcaTipo === 'bn' && p.tipo === 'bn');
  }
});

/* =========================================================
   SLUGS DE LAS FICHAS DE PRODUCTO (/producto/<slug>)
   ---------------------------------------------------------
   Cada producto con ficha propia tiene aquí su dirección web.
   Es la ÚNICA fuente de verdad: la usan tanto el generador de
   las fichas como la tienda para enlazarlas.

   NO SE CAMBIAN NUNCA una vez publicados. Si se renombra un
   producto, el slug se queda como está: cambiarlo borra todo
   el posicionamiento que esa dirección haya ganado en Google.

   AL AÑADIR UN PRODUCTO NUEVO: agregar aquí su slug y volver
   a ejecutar el generador de fichas.

   Las ofertas (oferta1, oferta2) NO llevan ficha a propósito:
   son promociones con caducidad y duplican productos que ya
   tienen la suya.
   ========================================================= */
const slugs = {
  bp1: "pack-proteina-liquida",
  bp2: "pack-proteina-polvo-vitaminas",
  bp3: "pack-energia-y-cabello",
  bp4: "pack-suplementacion-completa",
  lp1: "pack-completo-lvl",
  lp2: "pack-proteina-colageno-shaker",
  lp3: "pack-proteina-fibra-shaker",
  lp4: "pack-colageno-fibra-shaker",
  lp5: "pack-doble-fibra-shaker",
  lp6: "pack-doble-colageno-shaker",
  lp7: "pack-2-proteinas-shaker",
  bi1: "whey-protein-vainilla",
  bi2: "whey-protein-chocolate",
  bi3: "proteina-liquida-fresa",
  bi4: "proteina-liquida-maracumango",
  bi5: "gomitas-biotina",
  bi6: "gomitas-hierro-vitamina-c",
  bi7: "gomitas-multivitaminico",
  bi8: "gomitas-b12-acido-folico",
  bi9: "fibra-soluble",
  bi10: "colageno-hidrolizado",
  li1: "proteina-vainilla-high-iso",
  li2: "proteina-chocolate-high-iso",
  li3: "colageno-skinfinity",
  li4: "fibra-get-out-manzana-verde",
  bf1: "multivitaminico-tropical-tabletas",
  bf2: "multivitaminico-bayas-tabletas",
  nf1: "whey-protein-isolate-nutrifath",
  sp1: "geno-deep-care-advance",
  nx1: "nutranex-d-protin"
};

/* Devuelve la dirección de la ficha de un producto, o null si
   ese producto no tiene ficha (las ofertas). */
function urlProducto(id) {
  return slugs[id] ? "/producto/" + slugs[id] : null;
}

/* Se publica en window para que lo lean otras páginas
   (el selector) sin depender del scope del script. */
window.ZB_CATALOGO = productos;
window.ZB_TN = tn;
window.ZB_SLUGS = slugs;
window.ZB_URL_PRODUCTO = urlProducto;

/* =========================================================
   REGLAS DE COBRO (2026-10-01) — fuente única de verdad
   ---------------------------------------------------------
   Las usan el checkout de la web Y el cobro con tarjeta online
   (la función "izipay" en Supabase descarga ESTE archivo para
   calcular el monto real, así nadie puede pagar menos editando
   la página). Si cambias una tarifa o un descuento, cámbialo
   solo aquí: la web y el cobro se actualizan juntos.
   ========================================================= */
const reglasCobro = {
  /* Descuento fijo en soles según unidades B&N elegibles
     (eligibleForBnQuantityDiscount). Se aplica el tramo más alto. */
  descuentoBN: {
    nombre: 'Descuento B&N',
    tramos: [ { min: 4, desc: 40 }, { min: 3, desc: 25 }, { min: 2, desc: 15 } ]
  },
  trasladoProvincia: 10,   // traslado y embalaje a agencia Shalom
  envioCampana,            // envío gratis de la campaña Navidad (ver arriba)
  recargoTarjeta: 0.04     // 4% sobre productos + envío
};

/* Delivery en Lima y Callao por distrito (S/). */
const tarifasDeliveryLima = {
  "Ancón": 25, "Ate": 18, "Barranco": 18, "Bellavista": 10, "Breña": 12,
  "Callao": 10, "Carabayllo": 25, "Carmen de la Legua Reynoso": 10,
  "Cercado de Lima": 12, "Chaclacayo": 25, "Chorrillos": 20, "Cieneguilla": 25,
  "Comas": 20, "El Agustino": 15, "Independencia": 15, "Jesús María": 12,
  "La Molina": 20, "La Perla": 10, "La Punta": 12, "La Victoria": 12,
  "Lince": 12, "Los Olivos": 15, "Lurigancho - Chosica": 25, "Lurín": 25,
  "Magdalena del Mar": 12, "Mi Perú": 20, "Miraflores": 15, "Pachacámac": 25,
  "Pueblo Libre": 12, "Puente Piedra": 20, "Rímac": 12, "San Borja": 15,
  "San Isidro": 15, "San Juan de Lurigancho": 20, "San Juan de Miraflores": 20,
  "San Luis": 12, "San Martín de Porres": 12, "San Miguel": 12,
  "Santa Anita": 18, "Santa Rosa": 25, "Santiago de Surco": 18,
  "Surquillo": 15, "Ventanilla": 20, "Villa El Salvador": 20,
  "Villa María del Triunfo": 20
};
window.ZB_REGLAS_COBRO = reglasCobro;
window.ZB_TARIFAS_LIMA = tarifasDeliveryLima;
