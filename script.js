document.addEventListener('DOMContentLoaded', () => {

    // --- BASE DE DATOS DE PRODUCTOS (Sin cambios) ---
    const productData = {
        "Envases-Bidon": [
            { id: 1, name: "1 Litro", dilution: "N/A", bidon: "-", price: 1425.00 },
            { id: 2, name: "2 Litros", dilution: "N/A", bidon: "-", price: 1425.00 },
            { id: 3, name: "5 Litros (claro)", dilution: "N/A", bidon: "-", price: 1425.00 },
            { id: 4, name: "5 Litros (amarillo)", dilution: "N/A", bidon: "-", price: 825.00 },
            { id: 5, name: "10 Litros", dilution: "N/A", bidon: "-", price: 2970.00 },
            { id: 6, name: "20 Litros", dilution: "N/A", bidon: "-", price: 5175.00 },
            { id: 7, name: "100 Litros", dilution: "N/A", bidon: "-", price: 3630.00 },
            { id: 8, name: "200 Litros", dilution: "N/A", bidon: "-", price: 3630.00 }
        ],
        "Detergentes": [
            { id: 9, name: "DETERGENTE CON SUAVIZANTE", dilution: "No tiene dilución", bidon: "-", price: 1425.00 },
            { id: 10, name: "DETERGENTE CON SUAV ALOE", dilution: "No tiene dilución", bidon: "-", price: 1425.00 },
            { id: 11, name: "DETERGENTE LIMON", dilution: "No tiene dilución", bidon: "-", price: 1425.00 },
            { id: 12, name: "DETERGENTE COMUN", dilution: "No tiene dilución", bidon: "10", price: 825.00 },
            { id: 13, name: "DETERGENTE 1+3", dilution: "Diluir 1L en 3L de agua", bidon: "-", price: 2970.00 },
            { id: 14, name: "DETERGENTE DERBITON 1+2", dilution: "Diluir 1L en 2L de agua", bidon: "-", price: 5175.00 },
            { id: 15, name: "LAVAVAJILLAS REND PROGRESIVO", dilution: "No tiene dilución", bidon: "-", price: 3630.00 },
            { id: 16, name: "LAVAVAJILLAS ACTIVE GEL", dilution: "No tiene dilución", bidon: "-", price: 3630.00 }
        ],
        "Desinfectantes": [
            { id: 17, name: "CLORO 100%", dilution: "N/A", bidon: "-", price: 975.00 },
            { id: 18, name: "AGUA LAVANDINA", dilution: "N/A", bidon: "-", price: 675.00 },
            { id: 19, name: "DERGERM DESINFECTANTE", dilution: "N/A", bidon: "-", price: 7125.00 },
            { id: 20, name: "DERTHOL DESINFECTANTE DESODORANTE", dilution: "Diluir 1L en 10L de agua", bidon: "1L", price: 15150.00 },
            { id: 21, name: "DESINFECTANTE 1:20 BERE", dilution: "Diluir 1L en 20L de agua", bidon: "21L", price: 10875.00 },
            { id: 22, name: "DESINFECTANTE 1:20 CITRICO", dilution: "Diluir 1L en 20L de agua", bidon: "21L", price: 10875.00 },
            { id: 23, name: "DESINFECTANTE 1:20 LAVANDA", dilution: "Diluir 1L en 20L de agua", bidon: "21L", price: 9300.00 },
            { id: 24, name: "DESINFECTANTE 1:20 ORIGINAL", dilution: "Diluir 1L en 20L de agua", bidon: "21L", price: 10875.00 },
            { id: 25, name: "DESINFECTANTE CUATERNARIO", dilution: "No tiene dilución", bidon: "-", price: 1425.00 },
            { id: 26, name: "DERRIBANTE NUEVO", dilution: "1 en 20", bidon: "-", price: 46950.00 },
            { id: 27, name: "SANITIZANTE SPRAY", dilution: "No tiene dilución", bidon: "5L", price: 3150.00 },
            { id: 28, name: "NEUTRALIZADOR BACTERICIDA DE OLORES", dilution: "Diluir 1L en 5L de agua", bidon: "21L", price: 10725.00 },
            { id: 29, name: "DILUYENTE AL 35%", dilution: "No tiene dilución", bidon: "5L", price: 2925.00 },
            { id: 30, name: "DILUYENTE EN GEL", dilution: "No tiene dilución", bidon: "-", price: 1650.00 }
        ],
        "Ceras y Lustradores": [
            { id: 31, name: "ACONDICIONADOR DE PISOS", dilution: "Agregar 20% de agua", bidon: "-", price: 2625.00 },
            { id: 32, name: "ACONDLIMPIADOR 2 EN 1", dilution: "Diluir 1L en 3L de agua", bidon: "-", price: 6450.00 },
            { id: 33, name: "ACOND. LISTO 1+3 LAVANDA", dilution: "Diluir 1L en 3L de agua", bidon: "34L", price: 4875.00 },
            { id: 34, name: "AUTOBRILLO SILICONADO NATURAL", dilution: "Agregar 20% de agua", bidon: "-", price: 2970.00 },
            { id: 35, name: "AUTOBRILLO SILICONADO NEGRO", dilution: "Agregar 20% de agua", bidon: "-", price: 3675.00 },
            { id: 36, name: "AUTOBRILLO SILICONADO ROJO", dilution: "Agregar 20% de agua", bidon: "-", price: 3750.00 },
            { id: 37, name: "BRILLO ACRILICO", dilution: "Agregar 20% de agua", bidon: "-", price: 4170.00 },
            { id: 38, name: "CERA PARA MOSAICOS 1:1", dilution: "Diluir 1L en 1L de agua", bidon: "21L", price: 9870.00 },
            { id: 39, name: "LIMP 1:10 PLASTIFICADOS Y FLOTANTES", dilution: "Diluir 1L en 10L de agua", bidon: "21L", price: 14025.00 },
            { id: 40, name: "LUSTRA MUEBLES SILICONADO", dilution: "No tiene dilución", bidon: "-", price: 4950.00 },
            { id: 41, name: "REMOVEDOR DE CERAS", dilution: "No tiene dilución", bidon: "-", price: 2175.00 }
        ],
        "Auxiliares Textiles": [
            { id: 42, name: "APRESTO SILICONADO PERFUMADO", dilution: "No tiene dilución", bidon: "-", price: 2670.00 },
            { id: 43, name: "LAVANDINA PARA ROPA", dilution: "No tiene dilución", bidon: "-", price: 1485.00 },
            { id: 44, name: "QUITAMANCHAS", dilution: "Agregar 10% de agua", bidon: "-", price: 2370.00 },
            { id: 45, name: "SHAMPOO PARA PRENDAS FINAS", dilution: "No tiene dilución", bidon: "-", price: 2880.00 },
            { id: 46, name: "SHAMPOO PARA PRENDAS FINAS BAJA ESPUMA", dilution: "No tiene dilución", bidon: "-", price: 2880.00 },
            { id: 47, name: "SUAVIZANTE CONC. CELESTE", dilution: "Agregar 20% de agua", bidon: "-", price: 1155.00 },
            { id: 48, name: "SUAVIZANTE CONC. W.F.", dilution: "Agregar 20% de agua", bidon: "-", price: 1155.00 },
            { id: 49, name: "SUAVIZANTE CONC DOBLE PERF PREMIUM VIOLETA", dilution: "Agregar 20% de agua", bidon: "-", price: 1230.00 },
            { id: 50, name: "SUAVIZANTE CONC DOBLE PERF ROSAS-FRESIAS", dilution: "Agregar 20% de agua", bidon: "-", price: 1230.00 },
            { id: 51, name: "SUAVIZANTE CONC DOBLE PERFUME BLANCO", dilution: "Agregar 20% de agua", bidon: "-", price: 1230.00 },
            { id: 52, name: "SUAVIZANTE SIN COLOR/SIN PERFUME", dilution: "Agregar 20% de agua", bidon: "-", price: 750.00 }
        ],
        "Líquidos Baja Espuma": [
            { id: 53, name: "LIQUIDO BAJA ESPUMA VERDE", dilution: "No tiene dilución", bidon: "-", price: 840.00 },
            { id: 54, name: "LIQUIDO BAJA ESPUMA AZUL", dilution: "No tiene dilución", bidon: "-", price: 1020.00 },
            { id: 55, name: "LIQUIDO BAJA ESPUMA ROSA", dilution: "No tiene dilución", bidon: "-", price: 1350.00 },
            { id: 56, name: "LIQUIDO BAJA ESPUMA BLANQUEADOR (VERDE)", dilution: "No tiene dilución", bidon: "-", price: 1470.00 },
            { id: 57, name: "LIQUIDO BAJA ESPUMA SKP INTENSE (AZUL)", dilution: "No tiene dilución", bidon: "-", price: 1590.00 },
            { id: 58, name: "LIQUIDO BAJA ESPUMA ROPA FINA", dilution: "No tiene dilución", bidon: "-", price: 1875.00 },
            { id: 59, name: "LIQUIDO BAJA ESPUMA ROPA NEGRA", dilution: "No tiene dilución", bidon: "-", price: 1825.00 },
            { id: 60, name: "LIQUIDO BAJA ESPUMA DUAL 1+1", dilution: "Diluir 1L en 1L de agua", bidon: "-", price: 2490.00 }
        ],
        "Perfumes para la Ropa": [
            { id: 61, name: "PERFUME PARA ROPA TRADICIONAL", dilution: "No tiene dilución", bidon: "-", price: 2655.00 },
            { id: 62, name: "PERFUME PARA ROPA DAN", dilution: "No tiene dilución", bidon: "-", price: 2655.00 },
            { id: 63, name: "PERFUME PARA ROPA LAVADEROS", dilution: "No tiene dilución", bidon: "-", price: 2655.00 },
            { id: 64, name: "PERFUME PARA ROPA TIPO VIVERE", dilution: "No tiene dilución", bidon: "-", price: 2655.00 },
            { id: 65, name: "PERFUME PARA ROPA WF", dilution: "No tiene dilución", bidon: "-", price: 2655.00 },
            { id: 66, name: "PERFUME PARA ROPA ELEGANCE", dilution: "No tiene dilución", bidon: "-", price: 2655.00 },
            { id: 67, name: "PERFUME PARA ROPA PREMIUM", dilution: "No tiene dilución", bidon: "-", price: 2880.00 }
        ],
        "Perfuminas (Ambientes-Ropa)": [
            { id: 68, name: "PERFUMINA CH-ROSE", dilution: "No tiene dilución", bidon: "-", price: 3015.00 },
            { id: 69, name: "PERFUMINA CITRICA", dilution: "No tiene dilución", bidon: "-", price: 3015.00 },
            { id: 70, name: "PERFUMINA LAVADEROS", dilution: "No tiene dilución", bidon: "-", price: 3015.00 },
            { id: 71, name: "PERFUMINA LAVANDA", dilution: "No tiene dilución", bidon: "-", price: 3015.00 },
            { id: 72, name: "PERFUMINA LIMON", dilution: "No tiene dilución", bidon: "-", price: 3015.00 },
            { id: 73, name: "PERFUMINA MARACUYA", dilution: "No tiene dilución", bidon: "-", price: 3015.00 },
            { id: 74, name: "PERFUMINA ORIENTE", dilution: "No tiene dilución", bidon: "-", price: 3015.00 },
            { id: 75, name: "PERFUMINA TROPICAL", dilution: "No tiene dilución", bidon: "-", price: 3015.00 },
            { id: 76, name: "PERFUMINA UVA", dilution: "No tiene dilución", bidon: "-", price: 3015.00 },
            { id: 77, name: "PERFUMINA CHANEL", dilution: "No tiene dilución", bidon: "-", price: 3165.00 },
            { id: 78, name: "PERFUMINA COCO", dilution: "No tiene dilución", bidon: "-", price: 3165.00 },
            { id: 79, name: "PERFUMINA FRAMBUESA", dilution: "No tiene dilución", bidon: "-", price: 3165.00 },
            { id: 80, name: "PERFUMINA SHOPPING", dilution: "No tiene dilución", bidon: "-", price: 3165.00 },
            { id: 81, name: "PERFUMINA VAINILLA", dilution: "No tiene dilución", bidon: "-", price: 3165.00 },
            { id: 82, name: "PERFUMINA GOLD NUEVA!!", dilution: "No tiene dilución", bidon: "-", price: 3165.00 },
            { id: 83, name: "PERFUMINA BEBE", dilution: "No tiene dilución", bidon: "-", price: 3300.00 },
            { id: 84, name: "PERFUMINA CONY", dilution: "No tiene dilución", bidon: "-", price: 3300.00 },
            { id: 85, name: "PERFUMINA DV", dilution: "No tiene dilución", bidon: "-", price: 3300.00 },
            { id: 86, name: "PERFUMINA FRESIAS", dilution: "No tiene dilución", bidon: "-", price: 3300.00 },
            { id: 87, name: "PERFUMINA CHICLE", dilution: "No tiene dilución", bidon: "-", price: 3300.00 },
            { id: 88, name: "PERFUMINA COMFORT", dilution: "No tiene dilución", bidon: "-", price: 3300.00 },
            { id: 89, name: "PERFUMINA MANGO PREMIUM", dilution: "No tiene dilución", bidon: "-", price: 4890.00 },
            { id: 90, name: "PERFUMINA LA VIDA ES BELLA", dilution: "No tiene dilución", bidon: "-", price: 4890.00 },
            { id: 91, name: "PERFUMINA MARY STUART", dilution: "No tiene dilución", bidon: "-", price: 4890.00 }
        ],
        "Limpiadores y Desengrasantes": [
            { id: 92, name: "ANTIGRASA CONC. 5/10 NARANJA", dilution: "Diluir 1L en 10L de agua", bidon: "-", price: 11925.00 },
            { id: 93, name: "ANTIGRASA CONCENTRADO 1/10", dilution: "Diluir 1L en 10L de agua", bidon: "21L", price: 11025.00 },
            { id: 94, name: "ANTISARRO 1+2", dilution: "Diluir 1L en 2L de agua", bidon: "5L", price: 1470.00 },
            { id: 95, name: "DESENGRASANTE CONC 1/20-40", dilution: "Diluir 1L en 40L de agua", bidon: "21L", price: 14850.00 },
            { id: 96, name: "DESENGRASANTE GEL INDUSTRIAL", dilution: "No tiene dilución", bidon: "-", price: 1140.00 },
            { id: 97, name: "DESENGRASANTE P/LAVANDINA PLUS 500ml", dilution: "Diluir 1L en 10L de agua", bidon: "1L", price: 0 },
            { id: 98, name: "DESENGRASANTE GEL CON LAVANDINA", dilution: "No tiene dilución", bidon: "-", price: 2370.00 },
            { id: 99, name: "LIMPIA ALFOMBRAS", dilution: "No tiene dilución", bidon: "-", price: 3720.00 },
            { id: 100, name: "LIMPIABAÑOS BACTERICIDA", dilution: "Diluir 1L en 1L de agua", bidon: "21L", price: 4650.00 },
            { id: 101, name: "LIMPIADOR AMONIACO BLANCO 1/10", dilution: "Diluir 1L en 10L de agua", bidon: "21L", price: 5475.00 },
            { id: 102, name: "LIMPIADOR AMONIACO CITRICO 1/10", dilution: "Diluir 1L en 10L de agua", bidon: "21L", price: 5925.00 },
            { id: 103, name: "LIMPIADOR CREMOSO", dilution: "No tiene dilución", bidon: "-", price: 1800.00 },
            { id: 104, name: "LIMPIADOR OXIGENO ACTIVO", dilution: "N/A", bidon: "3L", price: 2570.00 },
            { id: 105, name: "LIMPIAHORNOS", dilution: "No tiene dilución", bidon: "3L", price: 1500.00 },
            { id: 106, name: "LIMPIAVIDRIOS MULTIUSOS", dilution: "No tiene dilución", bidon: "3L", price: 2070.00 },
            { id: 107, name: "POWER BAÑO 1:5", dilution: "1L en 5L de agua", bidon: "21L", price: 9450.00 },
            { id: 108, name: "POWER COCINA DESENGRASANTE 1:3", dilution: "Diluir 1L en 2L de agua", bidon: "3L", price: 4170.00 },
            { id: 109, name: "FIJADOR DE VAJILLA", dilution: "N/A", bidon: "-", price: 3420.00 }
        ],
        "Jabones Líquidos Multiuso": [
            { id: 110, name: "JABON LIQUIDO MULTIUSO ACQUA", dilution: "No tiene dilución", bidon: "-", price: 2040.00 },
            { id: 111, name: "JABON LIQUIDO MULTIUSO COCO", dilution: "No tiene dilución", bidon: "-", price: 2040.00 },
            { id: 112, name: "JABON LIQUIDO MULTIUSO DV", dilution: "No tiene dilución", bidon: "-", price: 2040.00 },
            { id: 113, name: "JABON LIQUIDO MULTIUSO FRESIAS", dilution: "No tiene dilución", bidon: "-", price: 2040.00 },
            { id: 114, name: "JABON LIQUIDO MULTIUSO FRUTOS ROJOS", dilution: "No tiene dilución", bidon: "-", price: 2040.00 },
            { id: 115, name: "JABON LIQUIDO MULTIUSO MARINA", dilution: "No tiene dilución", bidon: "-", price: 2040.00 },
            { id: 116, name: "JABON LIQUIDO MULTIUSO ROSA", dilution: "No tiene dilución", bidon: "-", price: 2040.00 },
            { id: 117, name: "JABON LIQUIDO MULTIUSO SHOWER", dilution: "No tiene dilución", bidon: "-", price: 2040.00 },
            { id: 118, name: "JABON LIQUIDO MULTIUSO MANGO", dilution: "No tiene dilución", bidon: "-", price: 2040.00 },
            { id: 119, name: "JABON LIQUIDO MULTIUSO CH-ROSE", dilution: "No tiene dilución", bidon: "-", price: 2040.00 },
            { id: 120, name: "JABON LIQUIDO MULTIUSO COTTON", dilution: "No tiene dilución", bidon: "-", price: 2040.00 },
            { id: 121, name: "JABON LIQUIDO MULTIUSO ANTISEPTICO", dilution: "No tiene dilución", bidon: "-", price: 2220.00 }
        ],
        "Línea Automotor": [
            { id: 122, name: "A.S. LIQUIDO P/PASTA", dilution: "Agregar 20% agua", bidon: "15L", price: 5970.00 },
            { id: 123, name: "BRILLO SILICONADO RESISTENTE P/CARROCERIAS", dilution: "N/A", bidon: "5L", price: 2820.00 },
            { id: 124, name: "LIMPIA MOTORES 1/20", dilution: "Diluir 1L en 20L de agua", bidon: "-", price: 2820.00 },
            { id: 125, name: "REVIVIDOR DE CUBIERTAS", dilution: "N/A", bidon: "-", price: 3120.00 },
            { id: 126, name: "REVIVIDOR DE INTERIORES SILICONADO", dilution: "N/A", bidon: "-", price: 10550.00 },
            { id: 127, name: "SHAMPOO LAVA AUTOS SILICONADO", dilution: "N/A", bidon: "-", price: 2775.00 },
            { id: 128, name: "SILICONA FLASH", dilution: "N/A", bidon: "-", price: 13200.00 },
            { id: 129, name: "SILICONA CREMA INTERIOR EXTERIOR", dilution: "N/A", bidon: "5L", price: 5750.00 },
            { id: 130, name: "SHAMPOO LAVA AUTOS NEUTRO NUEVO", dilution: "N/A", bidon: "5L", price: 3150.00 }
        ],
        "Desodorantes Tradicionales": [
            { id: 131, name: "DESPERTAR CAMPESTRE", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 12500.00 },
            { id: 132, name: "BAHIA", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 15300.00 },
            { id: 133, name: "SERENA", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 15300.00 },
            { id: 134, name: "SATOMI", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 15300.00 },
            { id: 135, name: "FANTASIA", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 18750.00 },
            { id: 136, name: "LIMA LIMON", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 18750.00 },
            { id: 137, name: "FLORAL", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 18750.00 },
            { id: 138, name: "BOUQUET LAVANDA", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 22050.00 },
            { id: 139, name: "BOUQUET MARINA", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 22050.00 },
            { id: 140, name: "SPA", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 22050.00 },
            { id: 141, name: "COLONIA INGLESA", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 22050.00 },
            { id: 142, name: "FRESCURA FRUTAL", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 22050.00 },
            { id: 143, name: "WANNA", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 22050.00 },
            { id: 144, name: "BOUQUET FLORAL", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 22050.00 },
            { id: 145, "name": "JAZMIN", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 22050.00 },
            { id: 146, "name": "ROPA LIMPIA", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 22050.00 },
            { id: 147, "name": "COCO", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 22050.00 },
            { id: 148, "name": "MANGO", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 22950.00 },
            { id: 149, "name": "ROMANCE", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 22950.00 },
            { id: 150, "name": "CHANEL", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 25350.00 },
            { id: 151, "name": "BEBE", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 25350.00 },
            { id: 152, "name": "BOUQUET ARPEAGE", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 25350.00 },
            { id: 153, "name": "CITRONELLA", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 25350.00 },
            { id: 154, "name": "CONY", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 25350.00 },
            { id: 155, "name": "FRESCO", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 25350.00 },
            { id: 156, "name": "DELIRIO", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 25350.00 },
            { id: 157, "name": "LEMON FRESH", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 25350.00 },
            { id: 158, "name": "TUTI FRUTI", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 25350.00 },
            { id: 159, "name": "FLORES BLANCAS", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 25350.00 },
            { id: 160, "name": "LIMON CARAMELO", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 25350.00 },
            { id: 161, "name": "CHICLE", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 25350.00 },
            { id: 162, "name": "UVA", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 28575.00 },
            { id: 163, "name": "OCEANIC", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 28575.00 },
            { id: 164, "name": "CITRONELLA CEDRON", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 28575.00 },
            { id: 165, "name": "COLONIA CITRICA", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 28575.00 },
            { id: 166, "name": "CHERRY", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 28575.00 },
            { id: 167, "name": "FRUTILLA", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 28575.00 },
            { id: 168, "name": "MARINA", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 28575.00 },
            { id: 169, "name": "HARMONY", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 28575.00 },
            { id: 170, "name": "LAVANDA", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 39525.00 },
            { id: 171, "name": "VAINILLA", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 41700.00 },
            { id: 172, "name": "PINOLUX", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 12600.00 },
            { id: 173, "name": "PINO MARINO", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 15300.00 },
            { id: 174, "name": "PINO IBERIA", dilution: "Diluir 1L en 9L de agua", bidon: "Incluido", price: 21750.00 }
        ]
    };

    // --- VARIABLES GLOBALES Y ELEMENTOS DEL DOM ---
    let cart = [];
    const categoryButtonsContainer = document.getElementById('category-buttons');
    const productDisplay = document.getElementById('product-display');
    const cartIcon = document.getElementById('cart-icon');
    const cartCount = document.getElementById('cart-count');
    const cartModal = document.getElementById('cart-modal');
    const closeModal = document.getElementById('close-modal');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total');
    const sendWhatsappButton = document.getElementById('send-whatsapp');
    const clearCartButton = document.getElementById('clear-cart');

    // --- FUNCIONES ---

    // Renderiza los botones de categoría
    function renderCategoryButtons() {
        // CAMBIO: Se ordenan las categorías alfabéticamente con .sort()
        const categories = Object.keys(productData).sort();
        
        categoryButtonsContainer.innerHTML = categories.map(category => 
            `<button data-category="${category}">${category.replace('-', ' ')}</button>`
        ).join('');

        if (categories.length > 0) {
            const firstButton = categoryButtonsContainer.querySelector('button');
            firstButton.classList.add('active');
            renderProductTable(categories[0]);
        }
    }

    // Renderiza la tabla de productos para una categoría
    function renderProductTable(category) {
        const products = productData[category];
        // CAMBIO: Se envuelve la tabla en un div para hacerla responsiva
        const tableHTML = `
            <div class="table-container">
                <table class="product-table">
                    <thead>
                        <tr>
                            <th>Producto</th>
                            <th>Dilución</th>
                            <th>¿Incluye Bidón?</th>
                            <th>Precio Final C/IVA</th>
                            <th>Cantidad</th>
                            <th>Acción</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${products.map(p => `
                            <tr>
                                <td>${p.name}</td>
                                <td>${p.dilution}</td>
                                <td>${p.bidon}</td>
                                <td>$${p.price.toFixed(2)}</td>
                                <td><input type="number" id="qty-${p.id}" value="1" min="1" class="product-quantity"></td>
                                <td><button class="btn" data-product-id="${p.id}">Agregar</button></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
        productDisplay.innerHTML = tableHTML;
    }

    // Actualiza la visualización del carrito (modal y contador)
    function updateCartView() {
        cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p>Tu carrito está vacío.</p>';
            cartTotalElement.innerHTML = '<strong>Total Estimado: $0.00</strong>';
        } else {
            cartItemsContainer.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <span>${item.name} (x${item.quantity})</span>
                    <span>$${(item.price * item.quantity).toFixed(2)}</span>
                </div>
            `).join('');
            
            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            cartTotalElement.innerHTML = `<strong>Total Estimado: $${total.toFixed(2)}</strong>`;
        }
    }
    
    // Agrega un producto al carrito
    function addToCart(productId, quantity) {
        const product = Object.values(productData).flat().find(p => p.id === productId);
        if (!product) return;

        const existingItem = cart.find(item => item.id === productId);

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({ ...product, quantity: quantity });
        }
        updateCartView();
    }
    
    // Genera y abre el enlace de WhatsApp
    function sendWhatsAppMessage() {
        if (cart.length === 0) {
            alert("Tu carrito está vacío. Agrega productos antes de enviar el pedido.");
            return;
        }

        const phoneNumber = "5491112345678"; // IMPORTANTE: Reemplaza con tu número de WhatsApp
        let message = "¡Hola Química Reko!\n\nQuisiera solicitar un presupuesto para el siguiente pedido:\n\n";
        
        cart.forEach(item => {
            message += `* ${item.name} (x${item.quantity}) - $${(item.price * item.quantity).toFixed(2)}\n`;
        });

        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        message += `\n*Total Estimado: $${total.toFixed(2)}*\n\n`;
        message += "Aguardo su contacto para coordinar pago y entrega. ¡Gracias!";

        const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(whatsappURL, '_blank');
    }


    // --- MANEJO DE EVENTOS ---

    // Clic en botones de categoría
    categoryButtonsContainer.addEventListener('click', (e) => {
        if (e.target.tagName === 'BUTTON') {
            document.querySelectorAll('.category-filters button').forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');
            const category = e.target.dataset.category;
            renderProductTable(category);
        }
    });

    // Clic en botones "Agregar" (usando delegación de eventos)
    productDisplay.addEventListener('click', (e) => {
        if (e.target.tagName === 'BUTTON' && e.target.dataset.productId) {
            const productId = parseInt(e.target.dataset.productId);
            const quantityInput = document.getElementById(`qty-${productId}`);
            const quantity = parseInt(quantityInput.value);
            if (quantity > 0) {
                addToCart(productId, quantity);
                // Pequeña mejora visual para confirmar la acción
                e.target.textContent = '¡Agregado!';
                setTimeout(() => {
                    e.target.textContent = 'Agregar';
                }, 1500);
            }
        }
    });

    // Abrir/Cerrar modal del carrito
    cartIcon.addEventListener('click', () => cartModal.style.display = 'flex');
    closeModal.addEventListener('click', () => cartModal.style.display = 'none');
    cartModal.addEventListener('click', (e) => {
        if (e.target === cartModal) { // Cierra si se hace clic en el fondo
            cartModal.style.display = 'none';
        }
    });

    // Botones del carrito
    sendWhatsappButton.addEventListener('click', sendWhatsAppMessage);
    clearCartButton.addEventListener('click', () => {
        if (confirm("¿Estás seguro de que quieres vaciar el carrito?")) {
            cart = [];
            updateCartView();
        }
    });


    // --- INICIALIZACIÓN ---
    renderCategoryButtons();
    updateCartView();
});