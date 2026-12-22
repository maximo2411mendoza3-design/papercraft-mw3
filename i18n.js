(function () {
  'use strict';

  const english = {
    'Papercraft MW3 | Modelos de automovilismo para armar': 'MW3 Papercraft | Motorsport Models to Build',
    'Explorá modelos de papercraft de Fórmula 1, GT3, cascos y figuras de MW3. Consultá imágenes e información de cada publicación, con opciones gratuitas y premium.': 'Explore MW3 papercraft models of Formula 1, GT3 cars, helmets, and figures. View images, model details, and free or premium options.',
    'Papercraft de automovilismo: modelos de Fórmula 1, GT3, cascos y figuras de MW3': 'Motorsport papercraft: Formula 1 and GT3 models, helmets, and figures by MW3',
    'Modelos de automovilismo en papercraft, listos para imprimir, armar y coleccionar.': 'Motorsport papercraft models, ready to print, build, and collect.',
    'Explorar modelos': 'Explore models',
    'Encargar un modelo': 'Commission a model',
    'Opciones gratuitas y premium': 'Free and premium options',
    'Detalles y formatos en cada modelo': 'Details and formats on every model',
    'Compras seguras vía': 'Secure purchases via',
    'Modelo premium': 'Premium model',
    'Descarga digital': 'Digital download',
    'Deslizá para descubrir más modelos': 'Scroll to discover more models',
    'Elegir modelo destacado': 'Choose a featured model',
    'Ver modelo anterior': 'View previous model',
    'Ver modelo siguiente': 'View next model',
    'Fotos anteriores': 'Previous photos',
    'Más fotos': 'More photos',
    'Ampliar vista': 'Enlarge view',
    'Cerrar publicación': 'Close listing',
    'Cerrar actualizaciones': 'Close updates',
    'Cerrar vista previa': 'Close preview',
    'Cerrar información': 'Close information',
    'Ver actualización': 'View update',
    'Seleccioná una arista del modelo 3D para editar el despliegue.': 'Select an edge on the 3D model to edit the unfold.',
    'Vista previa del desarrollo': 'Unfold preview',
    'Modelo 3D y selección de costuras': '3D model and seam selection',
    'Piezas desplegadas en hojas': 'Unfolded pieces on sheets',
    'Zoom de la hoja': 'Sheet zoom',
    'Referencias de líneas': 'Line legend',
    'Importar modelo desde carpeta': 'Import model from folder',
    'Elegí la carpeta que contiene el OBJ, su MTL y sus texturas': 'Choose the folder containing the OBJ, its MTL, and its textures',
    'Hoja anterior': 'Previous sheet',
    'Hoja siguiente': 'Next sheet',
    'Inicio': 'Home',
    'Imágenes': 'Images',
    'Modo oscuro': 'Dark mode',
    'Modo claro': 'Light mode',
    'Activar modo oscuro': 'Enable dark mode',
    'Desactivar modo oscuro': 'Disable dark mode',
    'Qué es MW3': 'About MW3',
    'Novedades': 'Latest',
    'Descuentos': 'Discounts',
    'Elegí tu modelo con 40% de descuento.': 'Choose your model with 40% off.',
    'con 40% de descuento en Ko-fi': 'with 40% off on Ko-fi',
    'Max Verstappen — Nürburgring NLS · Escala 1:20': 'Max Verstappen — Nürburgring NLS · 1:20 Scale',
    'Ferrari 296 GT3 n.º 51 — AF Corse-Francorchamps Motors (GT World Challenge Europe)': 'Ferrari 296 GT3 No. 51 — AF Corse-Francorchamps Motors (GT World Challenge Europe)',
    'Pack McLaren F1 2026 — Diseño base + diseño especial OKX (GP de Italia y GP de Madrid)': 'McLaren F1 2026 Pack — Base Livery + Special OKX Livery (Italian GP and Madrid GP)',
    'Visa Cash App RB (Racing Bulls) — GP de Japón 2026': 'Visa Cash App RB (Racing Bulls) — 2026 Japanese GP',
    'Desplazar para ver Novedades y redes sociales': 'Scroll to view the latest updates and social links',
    'Inspírate': 'Get inspired',
    'Vistas de los modelos 3D de papercraft de MW3, realizadas sin IA.': 'Views of MW3 3D papercraft models, created without AI.',
    'Autos': 'Cars',
    'Cascos': 'Helmets',
    'Figuras': 'Figures',
    'Otros': 'Other',
    'Información': 'Information',
    'Language': 'Idioma',
    'Preguntas frecuentes': 'FAQ',
    'Contacto': 'Contact',
    'Información sobre descargas': 'Download information',
    'Información breve para elegir, descargar e imprimir tus modelos.': 'Helpful information for choosing, downloading, and printing your models.',
    '¿Qué es MW3?': 'What is MW3?',
    '¿Cómo puedo descargar un modelo?': 'How can I download a model?',
    'Abrí la publicación del modelo. Si es gratuito, usá su botón de descarga; si es premium, seguí las opciones de compra que aparecen allí.': 'Open the model listing. For free models, use the download button; for premium models, follow the purchase options shown there.',
    '¿Qué diferencia hay entre los modelos gratuitos y los premium?': 'What is the difference between free and premium models?',
    'Los gratuitos se ofrecen sin pago. Los premium requieren completar la compra indicada en su publicación; los detalles figuran en cada modelo.': 'Free models are available at no cost. Premium models require completing the purchase shown on their listing; details are provided on each model page.',
    '¿Qué archivos incluye cada modelo?': 'Which files are included with each model?',
    'Depende del modelo. Revisá en su publicación los formatos disponibles, como PDF o PDO cuando se indique.': 'It depends on the model. Check its listing for available formats, such as PDF or PDO when specified.',
    '¿Qué necesito para abrir archivos PDO?': 'What do I need to open PDO files?',
    'Necesitás Pepakura Designer para usar el PDO como instructivo. La publicación indica si el modelo ofrece ese formato.': 'You need Pepakura Designer to use a PDO file as an assembly guide. The listing indicates whether that format is available.',
    '¿Cómo puedo imprimir los modelos?': 'How can I print the models?',
    'Usá el PDF y seguí las indicaciones del archivo y de la publicación. Comprobá el tamaño de impresión antes de cortar.': 'Use the PDF and follow the instructions in the file and listing. Check the print size before cutting.',
    '¿Qué escala tienen los modelos?': 'What scale are the models?',
    'La escala varía según el modelo y se indica en su publicación.': 'Scale varies by model and is listed on its page.',
    '¿Necesito experiencia para construir un modelo?': 'Do I need experience to build a model?',
    'No es imprescindible. Tené paciencia y prepará tijera y pegamento; la dificultad puede variar entre modelos.': 'No experience is required. Take your time and have scissors and glue ready; difficulty varies between models.',
    '¿Cómo puedo contactar con MW3 si tengo un problema?': 'How can I contact MW3 if I have a problem?',
    'Escribinos a': 'Email us at',
    'y contanos qué modelo o descarga necesitás revisar.': 'and tell us which model or download you need help with.',
    '¿Puedo modificar o compartir las descargas?': 'Can I modify or share the downloads?',
    'No. La descarga no autoriza a modificar, redistribuir ni subir los modelos a otros sitios sin autorización expresa del autor.': 'No. Downloading a model does not grant permission to modify, redistribute, or upload it to other sites without the author’s express permission.',
    'Todos los derechos reservados.': 'All rights reserved.',
    'Modelos de papercraft creados para aficionados al automovilismo.': 'Papercraft models made for motorsport enthusiasts.',
    'visitas': 'visits',
    '¿Consultas o preguntas? maximo2411mendoza3@gmail.com': 'Questions? Email maximo2411mendoza3@gmail.com',
    'Descargar PDF': 'Download PDF',
    'Actualizaciones de piezas': 'Part updates',
    'Como en la F1 real, algunas piezas del auto (como los alerones) cambian de forma durante la temporada. Acá vas a encontrar las versiones actualizadas de esas piezas, con foto comparativa y descarga aparte.': 'Just like in real F1, some car parts (such as wings) change during the season. Find updated versions here, with comparison photos and a separate download.',
    'Vista previa en Pepakura': 'Pepakura preview',
    'Cómo usar los archivos': 'How to use the files',
    'Para abrir el PDO como instructivo, necesitás tener Pepakura Designer instalado.': 'Install Pepakura Designer to use the PDO file as an assembly guide.',
    'Contraseña del PDO:': 'PDO password:',
    'Después de comprar, Ko-fi habilita la descarga al instante y envía un correo con el enlace al PDF y al PDO. Si no lo encontrás, revisá spam.': 'After purchase, Ko-fi enables the download instantly and emails a link to the PDF and PDO. If you cannot find it, check your spam folder.',
    'Próximamente disponible': 'Coming soon',
    'Año': 'Year',
    'Formato': 'Format',
    'Escala': 'Scale',
    'Auto': 'Model',
    'Campeonato': 'Championship',
    'Decoración': 'Livery',
    'Dificultad': 'Difficulty',
    'Edición': 'Edition',
    'Equipo': 'Team',
    'Escala Autos': 'Car scale',
    'Escala Casco': 'Helmet scale',
    'Evento': 'Event',
    'Fotos incluidas': 'Photos included',
    'Generación': 'Generation',
    'Librea': 'Livery',
    'Liverys incluidos': 'Liveries included',
    'Número': 'Number',
    'Nº': 'No.',
    'Páginas': 'Pages',
    'Piloto': 'Driver',
    'Pilotos': 'Drivers',
    'Precio': 'Price',
    'Temporada': 'Season',
    'GP': 'Grand Prix',
    'Tipo': 'Type',
    'Modelo papercraft': 'Papercraft model',
    'Papercraft': 'Papercraft',
    'Gratis': 'Free',
    'Próximamente': 'Coming soon',
    'Descargar gratis': 'Download for free',
    'Comprar': 'Buy',
    'Ver y descargar →': 'View and download',
    'Ver opciones de compra →': 'View purchase options',
    'Comprar ahora': 'Buy now',
    'Ver publicación': 'View listing',
    'Mostrar más': 'Show more',
    'Mostrar menos': 'Show less',
    'Filtrar': 'Filter',
    'Todas': 'All',
    'Categoría': 'Category',
    'Tipo': 'Type',
    'Premium': 'Premium',
    'Gratuito': 'Free',
    'Información del modelo': 'Model details',
    'Etiquetas': 'Tags',
    'Imágenes del modelo': 'Model images',
    'Modelos relacionados': 'Related models',
    'Vistas de Pepakura': 'Pepakura views',
    'Ruta de navegación': 'Breadcrumbs',
    'Catálogo': 'Catalog',
    'Ver descarga gratuita': 'View free download',
    'Ver opciones de compra': 'View purchase options',
    'Ver encargo y opciones': 'View commission options',
    'Ver todos los modelos de': 'View all models in',
    'en papercraft': 'papercraft',
    'No hay novedades que coincidan con la búsqueda.': 'No recent models match your search.',
    'Los cuatro modelos incorporados más recientemente aparecen primero.': 'The four newest models appear first.',
    'Vista del modelo 3D de papercraft MW3; no generada con IA.': 'View of an MW3 3D papercraft model; not AI-generated.',
    'Descarga próximamente': 'Download coming soon',
    'Descargar pieza actualizada': 'Download updated part',
    'La descarga no otorga derecho a modificar, redistribuir ni subir este modelo a otros sitios sin autorización expresa del autor.': 'Downloading this model does not grant permission to modify, redistribute, or upload it to other sites without the author’s express permission.',
    'Después del pago, Ko-fi habilita la descarga al instante y envía un correo con el enlace al PDF y al PDO. Revisá spam si no lo encontrás.': 'After payment, Ko-fi enables the download instantly and emails a link to the PDF and PDO. Check your spam folder if you cannot find it.',
    'El botón de descarga abre el enlace del archivo de este modelo. Revisá la página de descarga si necesitás instrucciones adicionales.': 'The download button opens the file link for this model. Check the download page for any additional instructions.',
    'Vista Pepakura': 'Pepakura view',
    'Vista del modelo 3D': '3D model view',
    'Desarrollo de las piezas': 'Unfolded parts',
    'Así se ve este modelo desarrollado en Pepakura antes de imprimirlo y armarlo. Estas vistas muestran cómo quedan distribuidas las piezas antes de imprimir y armar el modelo.': 'This is how the model looks unfolded in Pepakura before printing and assembly. These views show how the parts are arranged on the sheets.',
    'El modelo no tiene actualizaciones disponibles.': 'No updates are available for this model.',
    'Ver más': 'Learn more',
    'Actualizado': 'Updated',
    'Ver foto': 'View photo',
    'foto': 'photo',
    'publicación': 'listing',
    'publicaciones': 'listings',
    'Explorá': 'Explore',
    'Consultá imágenes e información de cada modelo.': 'View images and details for every model.',
    'Modelo papercraft de': 'Papercraft model of',
    'modelo de papercraft': 'papercraft model',
    'imagen del modelo de papercraft': 'papercraft model image',
    'vista del modelo de papercraft': 'papercraft model view',
    'vista Pepakura': 'Pepakura view',
    'en el catálogo': 'in the catalog',
    'Taller de papercraft 3D | MW3': '3D Papercraft Workshop | MW3',
    'TALLER': 'WORKSHOP',
    'Volver al sitio': 'Back to site',
    'Volver a Papercraft MW3': 'Back to MW3 Papercraft',
    'Editor de plantillas de papercraft': 'Papercraft template editor',
    'Controles del modelo y la plantilla': 'Model and template controls',
    'MODELO': 'MODEL',
    'Importar OBJ / STL': 'Import OBJ / STL',
    'Para texturas locales, elegí la carpeta con OBJ, MTL e imágenes': 'For local textures, choose the folder containing the OBJ, MTL, and image files',
    'Abrir carpeta': 'Open folder',
    'Cubo de ejemplo': 'Sample cube',
    'HOJA': 'SHEET',
    'Papel': 'Paper',
    'Carta · 216 × 279 mm': 'Letter · 216 × 279 mm',
    'Lado mayor (mm)': 'Longest side (mm)',
    'Pestaña (mm)': 'Tab (mm)',
    'Ajustar a una hoja': 'Fit on one sheet',
    'Números': 'Labels',
    'EXPORTAR': 'EXPORT',
    'Imprimir / PDF': 'Print / PDF',
    'Archivos procesados localmente en tu navegador.': 'Files are processed locally in your browser.',
    '6 superficies': '6 faces',
    'MODELO 3D': '3D MODEL',
    'Arrastrá para girar · pasá la tijera sobre una arista': 'Drag to rotate · move the scissors over an edge',
    'Cargá un modelo y seleccioná una arista.': 'Load a model and select an edge.',
    'Seleccioná una arista': 'Select an edge',
    'Restablecer': 'Reset',
    'HOJAS DE ARMADO': 'ASSEMBLY SHEETS',
    'Ajustar': 'Fit',
    'Tu plantilla aparecerá acá': 'Your template will appear here',
    'Subí un archivo OBJ o STL para empezar.': 'Upload an OBJ or STL file to get started.',
    'El cubo es una muestra. Cargá tu modelo para crear una plantilla.': 'The cube is a sample. Load your model to create a template.',
    'Doblez': 'Fold',
    'Corte manual': 'Manual cut',
    'Pestaña': 'Tab',
    'Arista resaltada': 'Highlighted edge',
    'Las líneas discontinuas indican dobleces y las continuas, cortes. Desactivá Ajustar a una hoja para conservar el tamaño y repartir el desarrollo en varias hojas. Los cortes manuales se resaltan en rojo y mantienen una pequeña separación entre bordes.': 'Dashed lines indicate folds and solid lines indicate cuts. Turn off Fit on one sheet to preserve the model size and spread the layout across multiple sheets. Manual cuts are highlighted in red and leave a small gap between edges.',
    'Hecho para crear, imprimir y armar.': 'Made for creating, printing, and building.',
    'Cargá un modelo y seleccioná una arista del modelo 3D para editar el despliegue.': 'Load a model and select an edge on the 3D model to edit the unfold.',
    'No se pudo leer la carpeta seleccionada.': 'Could not read the selected folder.',
    'La carpeta contiene varios modelos OBJ/STL. Elegí la carpeta de un solo modelo.': 'The folder contains multiple OBJ/STL models. Choose a folder with only one model.',
    'La carpeta no contiene un archivo OBJ o STL.': 'The folder does not contain an OBJ or STL file.',
    'El modelo supera el límite de 10.000 caras. Simplificalo e intentá de nuevo.': 'The model exceeds the 10,000-face limit. Simplify it and try again.',
    'El STL contiene coordenadas inválidas.': 'The STL contains invalid coordinates.',
    'No se encontraron caras STL válidas.': 'No valid STL faces were found.',
    'El archivo no contiene una malla 3D con caras.': 'The file does not contain a 3D mesh with faces.',
    'El modelo contiene coordenadas no válidas.': 'The model contains invalid coordinates.',
    'La malla tiene tamaño cero.': 'The mesh has zero size.',
    'No quedaron caras utilizables en la malla.': 'No usable faces remain in the mesh.',
    'No se puede desplegar una arista de longitud cero.': 'An edge with zero length cannot be unfolded.',
    'Solo podés cambiar costuras entre dos caras.': 'Seams can only be changed between two faces.',
    'La unión seleccionada ya no es válida.': 'The selected connection is no longer valid.',
    'Esa unión cerraría un ciclo. Cortá primero otra arista para abrir el desarrollo.': 'That connection would close a loop. Cut another edge first to open the layout.',
    'Una cara tiene una arista de longitud cero.': 'A face has an edge with zero length.',
    'La profundidad de pestañas debe estar entre 0 y 15 mm.': 'Tab depth must be between 0 and 15 mm.',
    'El lado mayor del modelo debe estar entre 10 y 500 mm.': 'The model’s longest side must be between 10 and 500 mm.',
    'Hay una pieza demasiado grande para el papel; reducí el tamaño del modelo.': 'A piece is too large for the paper; reduce the model size.',
    'Movimiento cancelado.': 'Movement cancelled.',
    'El borde exterior ya está abierto; elegí una arista interior.': 'The outer edge is already open; choose an interior edge.',
    'Esta arista ya está marcada como un corte manual.': 'This edge is already marked as a manual cut.',
    'Esta arista ya está cortada en el desarrollo. Elegí una línea azul de doblez para abrir una unión.': 'This edge is already cut in the layout. Choose a blue fold line to open a connection.',
    'Borde exterior': 'Outer edge',
    'Volver al automático': 'Restore automatic mode',
    'Cortar esta unión': 'Cut this connection',
    'Unir estas piezas': 'Join these pieces',
    'borde exterior': 'outer edge',
    'corte / costura': 'cut / seam',
    'doblez': 'fold',
    'corte extra': 'extra cut',
    'cortes extra': 'extra cuts',
    'Se añadió': 'Added',
    'para que las piezas no se unan por otra ruta.': 'to prevent the pieces from reconnecting through another route.',
    'Tijera activa · A/Esc': 'Scissors active · A/Esc',
    '✂ Tijera (A)': '✂ Scissors (A)',
    'de vértice': 'vertex',
    'de textura': 'texture',
    'faltan MTL:': 'missing MTL:',
    'faltan texturas:': 'missing textures:',
    'Faltan archivos asociados:': 'Missing associated files:',
    'Seleccioná el OBJ, su MTL y las imágenes en una sola importación; el navegador no abre automáticamente las rutas locales del MTL.': 'Select the OBJ, its MTL, and the images in one import; the browser cannot automatically open local paths referenced by the MTL.',
    'El OBJ no referencia un MTL; se muestran colores básicos.': 'The OBJ does not reference an MTL file; basic colors are shown.',
    'material': 'material',
    'materiales': 'materials',
    'con textura.': 'with textures.',
    'Se leyeron los colores por vértice del OBJ.': 'Vertex colors were read from the OBJ.',
    'Se trataron': 'Treated',
    'arista no manifold': 'non-manifold edge',
    'aristas no manifold': 'non-manifold edges',
    'como cortes abiertos para desplegar la malla.': 'as open cuts to unfold the mesh.',
    'caras duplicadas o degeneradas.': 'duplicate or degenerate faces.',
    'Corte aplicado a la arista': 'Cut applied to edge',
    '; las piezas quedaron separadas y se actualizaron las hojas.': '; the pieces have been separated and the sheets updated.',
    'rotada': 'rotated',
    'reubicada': 'moved',
    'Muestra cargada. Probá cambiar el papel o el tamaño, y descargá la plantilla.': 'Sample loaded. Try changing the paper or size, then download the template.',
    'Seleccioná un modelo .OBJ o .STL. Para texturas OBJ, agregá también el .MTL y las imágenes.': 'Select an .OBJ or .STL model. For OBJ textures, also include the .MTL and image files.',
    'Procesando el modelo en este dispositivo…': 'Processing the model on this device…',
    'No se pudo procesar el archivo.': 'The file could not be processed.',
    'Convertí modelos 3D en plantillas de papercraft. Importá OBJ con materiales MTL y texturas, o STL, y descargá hojas SVG o PDF.': 'Turn 3D models into papercraft templates. Import OBJ files with MTL materials and textures, or STL files, then export SVG or PDF sheets.',
    'Copiá el bloque { ... } completo': 'Copy the complete { ... } block',
    'Pegalo DESPUÉS del último } y ANTES del ]': 'Paste it AFTER the last } and BEFORE the ]',
    'Separalo con una coma del bloque anterior': 'Separate it from the previous block with a comma',
    'Listo — index.html lee todo desde acá solo': 'Done — index.html reads everything from here automatically',
    'Plantilla distribuida en': 'Layout distributed across',
    'de armado; tamaño final:': 'for assembly; final size:',
    'Modelo listo:': 'Model ready:',
    'superficie': 'face',
    'superficies': 'faces',
    'pieza': 'piece',
    'piezas': 'pieces',
    'hoja': 'sheet',
    'hojas': 'sheets',
    'Se descartaron': 'Discarded',
    'caras inválidas.': 'invalid faces.',
    'Pieza': 'Piece',
    'de la hoja': 'on sheet',
    'girada; el cambio se usará al descargar e imprimir.': 'rotated; the change will be applied when downloading and printing.',
    'El cambio se usará al descargar e imprimir.': 'The change will be applied when downloading and printing.',
    'tamaño final': 'final size',
    'La profundidad de pestañas debe estar entre': 'Tab depth must be between',
    'El lado mayor del modelo debe estar entre': 'The model’s longest side must be between',
    'Cargá un modelo y seleccioná una arista': 'Load a model and select an edge',
    'Arista': 'Edge',
    'costura': 'seam',
    'Se procesan localmente': 'Processed locally',
    'El archivo': 'The file',
    'supera el límite de 25 MB.': 'exceeds the 25 MB limit.',
    'Color de vértice inválido en la línea': 'Invalid vertex color on line',
    'del OBJ.': 'of the OBJ file.',
    'Índice': 'Index',
    'inválido en la línea': 'is invalid on line',
    'fuera de rango en la línea': 'is out of range on line',
    'Coordenadas inválidas en la línea': 'Invalid coordinates on line',
    'Coordenadas UV inválidas en la línea': 'Invalid UV coordinates on line',
    'Solo podés cambiar costuras entre dos caras.': 'You can only change seams between two faces.',
    'Esa unión cerraría un ciclo. Cortá primero otra arista para abrir el desarrollo.': 'That connection would create a loop. Cut another edge first to open the layout.',
    'Desactivá Ajustar a una hoja': 'Turn off Fit on one sheet',
    'Compras seguras vía Ko-fi': 'Secure purchases via Ko-fi',
    'Pago seguro': 'Secure payment',
    'Descarga al instante y correo con enlace': 'Instant download and an email with the link',
    'Descarga gratuita': 'Free download',
    'Archivo disponible en el enlace': 'File available at the link',
    'El archivo todavía no está disponible': 'The file is not available yet',
    'Pago seguro · Recibís el PDF apenas se confirma el pago': 'Secure payment · The PDF is delivered as soon as payment is confirmed',
    '¿Cómo funciona?': 'How does it work?',
    'Mi nombre es Máximo, soy de Formosa, una ciudad al norte de Argentina, y MW3 es mi proyecto personal, un espacio donde comparto exclusivamente modelos de papercraft diseñados y desarrollados por mí, inspirados en el mundo del automovilismo.': 'My name is Máximo. I am from Formosa, a city in northern Argentina, and MW3 is my personal project: a place where I share papercraft models that I design and develop, inspired by the world of motorsport.',
    'Este proyecto nace de mi pasión por el motorsport y de la ambición de llevar el papercraft mucho más allá de lo convencional. Busco crear modelos que alcancen un alto nivel de realismo, precisión y calidad, utilizando técnicas propias, investigación constante y herramientas desarrolladas internamente para perfeccionar cada etapa del diseño y la construcción.': 'This project grew from my passion for motorsport and my ambition to take papercraft beyond the conventional. I aim to create highly realistic, precise, and well-crafted models using original techniques, ongoing research, and in-house tools to refine every stage of design and assembly.',
    'A través de la innovación y el desarrollo de nuevas técnicas, mi objetivo es lograr modelos cada vez más detallados y optimizados, expandiendo la variedad de categorías, vehículos y diseños que puedo crear en menos tiempo, sin comprometer su calidad.': 'Through innovation and new techniques, my goal is to create increasingly detailed and optimized models, expanding the range of categories, vehicles, and designs I can produce in less time without compromising quality.',
    'Pero MW3 aspira a ser mucho más que una página de papercraft. Mi ambición es construir, a largo plazo, una verdadera enciclopedia del motorsport, un espacio que abarque su historia, sus vehículos, pilotos, equipos, categorías y momentos icónicos, representados a través del diseño y la creatividad.': 'But MW3 aims to be much more than a papercraft website. My long-term ambition is to build a true motorsport encyclopedia: a place covering its history, vehicles, drivers, teams, categories, and iconic moments through design and creativity.',
    'Al mismo tiempo, quiero aportar muchísimo a la comunidad de papercraft de automovilismo, compartiendo mis creaciones, explorando nuevas posibilidades y contribuyendo al crecimiento de una disciplina que todavía tiene un enorme potencial por descubrir.': 'At the same time, I want to contribute to the motorsport papercraft community by sharing my creations, exploring new possibilities, and helping grow a discipline with enormous potential still to be discovered.',
    'MW3 es un proyecto en constante evolución, impulsado por la pasión, la creatividad y la búsqueda permanente de superar los límites de lo que se puede construir con papel.': 'MW3 is an evolving project driven by passion, creativity, and the constant pursuit of pushing the limits of what can be built with paper.',
    'Seleccionar idioma': 'Choose language',
    'English': 'English',
    'Español': 'Español'
  };
  const categoryEnglish = {
    f1: 'Formula 1',
    'formula-e': 'Formula E',
    'formula-academy': 'Formula Academy',
    gt3: 'GT3 cars',
    cascos: 'Helmets',
    figuras: 'Figures',
    otros: 'Other'
  };

  Object.entries(categoryEnglish).forEach(([key, value]) => {
    const source = {
      f1: 'Fórmula 1',
      'formula-e': 'Formula E',
      'formula-academy': 'Formula Academy',
      gt3: 'Autos GT3',
      cascos: 'Cascos',
      figuras: 'Figuras',
      otros: 'Otros'
    }[key];
    if (source) english[source] = value;
  });

  const modelTranslationsUrl = new URL('models.en.json', document.currentScript.src).href;
  const sourceModelsUrl = new URL('models.json', document.currentScript.src).href;
  let language = 'en';
  let modelTranslations = {};
  const sourceText = new WeakMap();
  const sourceAttributes = new WeakMap();
  const textPairs = new Map(Object.entries(english));
  const attributeNames = ['aria-label', 'title', 'placeholder', 'alt', 'content'];
  let observer;

  function readLanguage() {
    try {
      return localStorage.getItem('mw3-language') === 'es' ? 'es' : 'en';
    } catch (error) {
      console.warn('Could not read the saved language preference.', error);
      return 'en';
    }
  }

  function mergeDeep(target, source) {
    Object.keys(source).forEach(key => {
      const sourceValue = source[key];
      if (sourceValue && typeof sourceValue === 'object' && !Array.isArray(sourceValue)) {
        const targetValue = target[key] && typeof target[key] === 'object' && !Array.isArray(target[key])
          ? target[key]
          : {};
        target[key] = mergeDeep(targetValue, sourceValue);
      } else {
        target[key] = sourceValue;
      }
    });
    return target;
  }

  function pairText(source, translated) {
    if (typeof source !== 'string' || typeof translated !== 'string' || source === translated) return;
    if (/^(https?:|mailto:|\/|imgs\/|pdfs\/)/i.test(source)) return;
    textPairs.set(source, translated);
    const plainSource = source.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    const plainTranslated = translated.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    if (plainSource && plainTranslated && plainSource !== source) textPairs.set(plainSource, plainTranslated);
  }

  function pairModelFields(source, translated) {
    if (typeof source === 'string') {
      pairText(source, translated);
      return;
    }
    if (Array.isArray(source) && Array.isArray(translated)) {
      source.forEach((value, index) => pairModelFields(value, translated[index]));
      return;
    }
    if (!source || !translated || typeof source !== 'object' || typeof translated !== 'object') return;

    Object.keys(translated).forEach(key => {
      if (key === 'meta' && source[key] && translated[key]) {
        const sourceEntries = Object.entries(source[key]);
        const translatedEntries = Object.entries(translated[key]);
        translatedEntries.forEach(([translatedKey, value], index) => {
          const sourceEntry = sourceEntries[index];
          if (!sourceEntry) return;
          pairText(sourceEntry[0], translatedKey);
          pairModelFields(sourceEntry[1], value);
        });
      } else if (Object.prototype.hasOwnProperty.call(source, key)) {
        pairModelFields(source[key], translated[key]);
      }
    });
  }

  function replacePhrases(value) {
    if (textPairs.has(value)) return textPairs.get(value);
    let result = value;
    const pairs = Array.from(textPairs.entries()).sort((a, b) => b[0].length - a[0].length);
    pairs.forEach(([source, translated]) => {
      if (source.length < 3 || !result.includes(source)) return;
      result = result.split(source).join(translated);
    });
    result = result
      .replace(/\bHoja (\d+) de (\d+)\b/g, 'Page $1 of $2')
      .replace(/\bpublicación(es)?\b/g, (_, plural) => plural ? 'listings' : 'listing')
      .replace(/^(\d+) modelos? disponibles?$/i, '$1 models available')
      .replace(/^Ver (\d+) modelos? más$/i, 'View $1 more models')
      .replace(/^(\d+) modelos?$/i, '$1 models')
      .replace(/^(\d+) modelo$/i, '$1 model')
      .replace(/^(\d+) liverys$/i, '$1 liveries')
      .replace(/de papercraft de/g, 'of papercraft models in')
      .replace(/de MW3/g, 'from MW3')
      .replace(/\bFórmula 1\b/g, 'Formula 1')
      .replace(/\bAutos GT3\b/g, 'GT3 cars')
      .replace(/\bCascos\b/g, 'Helmets')
      .replace(/\bFiguras\b/g, 'Figures')
      .replace(/\bOtros\b/g, 'Other');
    return result;
  }

  function preserveWhitespace(original, translated) {
    const start = original.match(/^\s*/)[0];
    const end = original.match(/\s*$/)[0];
    return start + translated + end;
  }

  function translateTextNode(node) {
    if (!node || !node.parentElement || node.parentElement.closest('script,style,noscript,svg')) return;
    if (!sourceText.has(node)) sourceText.set(node, node.nodeValue);
    const original = sourceText.get(node);
    const trimmed = original.trim();
    if (!trimmed) return;
    const translated = language === 'en' ? replacePhrases(trimmed) : trimmed;
    node.nodeValue = preserveWhitespace(original, translated);
  }

  function translateAttribute(element, attribute) {
    if (!element.hasAttribute(attribute)) return;
    if (element.classList.contains('mw3-language-select') && attribute === 'aria-label') {
      element.setAttribute(attribute, language === 'en' ? 'Choose language' : 'Seleccionar idioma');
      return;
    }
    let originals = sourceAttributes.get(element);
    if (!originals) {
      originals = {};
      sourceAttributes.set(element, originals);
    }
    if (!Object.prototype.hasOwnProperty.call(originals, attribute)) {
      originals[attribute] = element.getAttribute(attribute);
    }
    const original = originals[attribute];
    element.setAttribute(attribute, language === 'en' ? replacePhrases(original) : original);
  }

  function translateTree(root) {
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) translateTextNode(node);
    if (root.nodeType === Node.ELEMENT_NODE) {
      attributeNames.forEach(attribute => translateAttribute(root, attribute));
      root.querySelectorAll('*').forEach(element => attributeNames.forEach(attribute => translateAttribute(element, attribute)));
    }
  }

  function translateJsonLd() {
    document.querySelectorAll('script[type="application/ld+json"]').forEach(script => {
      if (!script.dataset.mw3OriginalJson) script.dataset.mw3OriginalJson = script.textContent;
      if (language === 'es') {
        script.textContent = script.dataset.mw3OriginalJson;
        return;
      }
      try {
        const data = JSON.parse(script.dataset.mw3OriginalJson);
        const translateValue = value => {
          if (typeof value === 'string') return replacePhrases(value);
          if (Array.isArray(value)) return value.map(translateValue);
          if (value && typeof value === 'object') {
            Object.keys(value).forEach(key => {
              value[key] = key === 'inLanguage' ? 'en' : translateValue(value[key]);
            });
          }
          return value;
        };
        script.textContent = JSON.stringify(translateValue(data));
      } catch (error) {
        console.error('Could not localize structured page data.', error);
      }
    });
  }

  function setLanguage(nextLanguage) {
    language = nextLanguage === 'es' ? 'es' : 'en';
    document.documentElement.lang = language;
    try {
      localStorage.setItem('mw3-language', language);
    } catch (error) {
      console.warn('Could not save the language preference.', error);
    }
    translateTree(document.body);
    translateJsonLd();
    const localeMeta = document.querySelector('meta[property="og:locale"]');
    if (localeMeta) localeMeta.content = language === 'en' ? 'en_US' : 'es_AR';
    document.querySelectorAll('.mw3-language-select').forEach(select => {
      select.value = language;
      select.setAttribute('aria-label', language === 'en' ? 'Choose language' : 'Seleccionar idioma');
    });
  }

  function addLanguageSelector() {
    if (document.querySelector('.mw3-language-control')) return;
    const control = document.createElement('label');
    control.className = 'mw3-language-control';
    control.innerHTML = '<span class="mw3-language-label">Language</span><select class="mw3-language-select" aria-label="Choose language"><option value="en">English</option><option value="es">Español</option></select>';
    control.querySelector('select').addEventListener('change', event => {
      setLanguage(event.target.value);
      window.location.reload();
    });
    const navbar = document.querySelector('.navbar-inner');
    const siteNav = document.querySelector('header .site-nav');
    const topbar = document.querySelector('header.topbar');
    if (navbar) navbar.appendChild(control);
    else if (siteNav) siteNav.appendChild(control);
    else if (topbar) {
      const backLink = topbar.querySelector('.back-link');
      topbar.insertBefore(control, backLink || null);
    }
  }

  function installStyles() {
    if (document.getElementById('mw3-language-styles')) return;
    const style = document.createElement('style');
    style.id = 'mw3-language-styles';
    style.textContent = '.mw3-language-control{display:inline-flex;align-items:center;gap:7px;flex-shrink:0;margin-left:10px;font:inherit}.mw3-language-label{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}.mw3-language-select{min-height:36px;padding:5px 10px;border:1px solid currentColor;border-radius:999px;background:var(--surface,#fff);color:inherit;font:inherit;font-size:.82rem;cursor:pointer}.topbar .mw3-language-control{margin:0 12px 0 auto}.topbar .mw3-language-select{border-color:#d6d3d1;color:#292524}';
    document.head.appendChild(style);
  }

  function initialize() {
    installStyles();
    addLanguageSelector();
    translateTree(document.body);
    if (observer) observer.disconnect();
    observer = new MutationObserver(records => {
      records.forEach(record => {
        if (record.type === 'childList') {
          record.addedNodes.forEach(node => {
            if (node.nodeType === Node.TEXT_NODE) translateTextNode(node);
            else if (node.nodeType === Node.ELEMENT_NODE) translateTree(node);
          });
        } else if (record.type === 'attributes') {
          translateAttribute(record.target, record.attributeName);
        }
      });
    });
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: attributeNames });
    setLanguage(language);
  }

  function localizeModel(model) {
    if (language !== 'en') return model;
    const translated = modelTranslations[model.name];
    if (!translated) throw new Error(`Missing English localization for model "${model.name}".`);
    const localized = mergeDeep(JSON.parse(JSON.stringify(model)), translated);
    localized.sourceName = model.name;
    localized.tags = model.tags;
    return localized;
  }

  language = readLanguage();
  document.documentElement.lang = language;

  const ready = Promise.all([
    fetch(sourceModelsUrl).then(response => {
      if (!response.ok) throw new Error(`Could not load ${sourceModelsUrl}: ${response.status}`);
      return response.json();
    }),
    fetch(modelTranslationsUrl).then(response => {
      if (!response.ok) throw new Error(`Could not load ${modelTranslationsUrl}: ${response.status}`);
      return response.json();
    })
  ]).then(([sourceModels, translations]) => {
    modelTranslations = translations;
    sourceModels.forEach(model => {
      const translated = modelTranslations[model.name];
      if (!translated) throw new Error(`Missing English localization for model "${model.name}".`);
      pairModelFields(model, translated);
    });
    setLanguage(language);
    return true;
  }).catch(error => {
    console.error('MW3 localization could not be loaded.', error);
    throw error;
  });

  window.MW3I18n = {
    ready,
    setLanguage,
    getLanguage: () => language,
    localizeModel
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize, { once: true });
  } else {
    initialize();
  }
})();
