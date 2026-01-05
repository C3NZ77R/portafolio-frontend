# Ideas de Diseño para Portafolio Front-End

<response>
<text>
**Movimiento de Diseño**: Neo-Brutalismo Digital

**Principios Fundamentales**:
1. **Contraste audaz y estructura cruda**: Uso de bordes gruesos, sombras duras y tipografía contundente que rompe con la suavidad del diseño moderno
2. **Honestidad visual**: Los elementos no pretenden ser lo que no son; las cajas son cajas, los botones son claramente botones
3. **Jerarquía tipográfica extrema**: Combinación de tamaños dramáticamente diferentes para crear impacto visual inmediato
4. **Color como declaración**: Paleta limitada pero intensa, con colores saturados que contrastan fuertemente con fondos neutros

**Filosofía de Color**:
Fondo blanco crudo (#FAFAFA) con acentos de negro intenso (#0A0A0A) y un color primario vibrante (amarillo eléctrico #FFE500) para elementos interactivos. El contraste es máximo, sin gradientes ni transiciones suaves. Los colores secundarios incluyen verde lima (#BFFF00) y magenta (#FF006E) para destacar proyectos específicos.

**Paradigma de Layout**:
Grid asimétrico con bloques de contenido que se superponen intencionalmente. Las secciones no siguen un flujo vertical tradicional; en su lugar, crean una composición tipo collage donde los elementos flotan y se intersectan. Uso de márgenes negativos y z-index para crear profundidad mediante capas.

**Elementos Distintivos**:
1. **Bordes gruesos negros (4-8px)** alrededor de todas las tarjetas y contenedores principales
2. **Sombras duras desplazadas** (8px x 8px) sin blur, creando efecto de papel recortado
3. **Tipografía de display bold** para títulos con tracking ajustado, contrastando con mono-space para código

**Filosofía de Interacción**:
Las interacciones son directas y táctiles. Los hover states cambian colores abruptamente sin transiciones suaves. Los clicks producen cambios inmediatos. Los botones se "hunden" visualmente mediante cambio de sombra. Todo comunica acción física y respuesta inmediata.

**Animación**:
Movimientos rápidos y decididos (150-200ms). Sin easing suave; preferir cubic-bezier agresivos o linear. Las animaciones de entrada son directas: elementos que "caen" o "saltan" a su posición. Evitar fade-ins sutiles; preferir scale y translate con timing preciso.

**Sistema Tipográfico**:
- **Display**: Space Grotesk Bold (700) para títulos principales, tamaños 48-72px
- **Headings**: Space Grotesk SemiBold (600) para subtítulos, tamaños 24-36px  
- **Body**: IBM Plex Sans Regular (400) para texto corrido, 16-18px
- **Code/Tech**: JetBrains Mono Medium (500) para etiquetas de tecnología y snippets, 14px
- **Hierarchy**: Contraste extremo entre niveles (ratio 2:1 mínimo entre tamaños consecutivos)
</text>
<probability>0.08</probability>
</response>

<response>
<text>
**Movimiento de Diseño**: Minimalismo Orgánico Japonés (Wabi-Sabi Digital)

**Principios Fundamentales**:
1. **Belleza en la imperfección**: Elementos con ligeras asimetrías intencionales y texturas sutiles que evocan materiales naturales
2. **Ma (間) - Espacio negativo activo**: El vacío no es ausencia sino presencia; el espacio entre elementos tiene tanto peso como los elementos mismos
3. **Simplicidad esencial**: Cada elemento debe justificar su existencia; si no añade valor, se elimina
4. **Fluidez temporal**: El diseño respeta el ritmo natural de lectura y exploración del usuario

**Filosofía de Color**:
Paleta monocromática expandida basada en tonos tierra y naturales. Base de beige cálido (#F5F1E8) con grises orgánicos (#4A4A48, #8B8B88). Acento único en verde musgo desaturado (#6B7F5E) para elementos interactivos. Uso estratégico de sepia (#D4C5B0) para crear profundidad sin romper la armonía. La intención es evocar papel washi, piedra y madera envejecida.

**Paradigma de Layout**:
Layout vertical fluido con secciones que respiran. Cada bloque de contenido tiene márgenes generosos (mínimo 120px verticales). Ancho de contenido limitado a 680px para lectura óptima, centrado con amplios márgenes laterales. Elementos flotantes sutiles (imágenes, tarjetas) que rompen la cuadrícula de manera orgánica, como hojas sobre agua.

**Elementos Distintivos**:
1. **Líneas divisorias sutiles** (1px, opacity 0.15) que separan secciones como trazos de pincel
2. **Bordes redondeados variables** (8-24px) que imitan formas naturales, no uniformes
3. **Texturas de papel** aplicadas con noise sutil (opacity 0.03) sobre fondos principales

**Filosofía de Interacción**:
Las interacciones son contemplativas y fluidas. Los hover states revelan información gradualmente, como tinta extendiéndose en papel. Los elementos responden con suavidad, invitando a la exploración pausada. Los micro-movimientos sugieren vida orgánica: ligeros balanceos, respiraciones sutiles.

**Animación**:
Transiciones lentas y naturales (400-600ms) con easing orgánico (cubic-bezier(0.4, 0, 0.2, 1)). Las animaciones imitan movimientos naturales: hojas cayendo, agua fluyendo. Parallax muy sutil en scroll (0.3-0.5x) que añade profundidad sin marear. Elementos que "aparecen" mediante fade + slight translate up, como niebla disipándose.

**Sistema Tipográfico**:
- **Display**: Crimson Pro Light (300) para títulos principales, tamaños 56-64px, line-height 1.1
- **Headings**: Crimson Pro Regular (400) para subtítulos, tamaños 28-32px, line-height 1.3
- **Body**: Source Serif 4 Regular (400) para texto corrido, 17px, line-height 1.7 (lectura contemplativa)
- **Labels**: Inter Regular (400) para etiquetas y UI, 14px, letter-spacing 0.02em
- **Hierarchy**: Transiciones suaves entre tamaños (ratio 1.5:1), peso visual mediante spacing no solo tamaño
</text>
<probability>0.07</probability>
</response>

<response>
<text>
**Movimiento de Diseño**: Futurismo Glassmorphic con Influencia Cyberpunk

**Principios Fundamentales**:
1. **Capas de profundidad**: Múltiples planos visuales que crean sensación de espacio tridimensional mediante transparencias y blur
2. **Luz como elemento estructural**: El diseño se construye con luz, reflejos y brillos; los elementos parecen emitir o reflejar luz
3. **Tecnología visible**: Los componentes técnicos (código, stacks) se celebran visualmente con efectos holográficos
4. **Dinamismo constante**: Nada es completamente estático; gradientes animados y partículas crean vida continua

**Filosofía de Color**:
Fondo oscuro profundo (#0D0D12) con gradientes de azul eléctrico (#0EA5E9) a púrpura neón (#A855F7) y cyan brillante (#06B6D4). Los elementos glassmorphic usan blanco semi-transparente (rgba(255,255,255,0.1)) con bordes luminosos. Acentos en verde neón (#10B981) para estados activos y rosa eléctrico (#EC4899) para elementos destacados. La intención es evocar interfaces holográficas y pantallas LED de alta tecnología.

**Paradigma de Layout**:
Layout de tarjetas flotantes con efecto glassmorphic. Las secciones principales son "ventanas" semi-transparentes que se superponen sobre un fondo con gradiente animado. Grid bento-box para proyectos, donde cada tarjeta tiene tamaño variable creando ritmo visual. Elementos que rompen los contenedores con efectos de glow y overflow intencional.

**Elementos Distintivos**:
1. **Glassmorphic cards**: backdrop-filter blur(20px), bordes con gradiente sutil, sombras de color
2. **Glow effects**: box-shadow con múltiples capas de color neón (0 0 20px, 0 0 40px, 0 0 80px)
3. **Líneas de conexión animadas**: Trazos luminosos que conectan secciones, simulando circuitos

**Filosofía de Interacción**:
Las interacciones son futuristas y responsivas. Los hover states intensifican el glow y aumentan el blur. Los elementos reaccionan al cursor con efectos de "magnetic pull" sutil. Los clicks producen ondas de luz que se expanden. Todo comunica tecnología avanzada y precisión digital.

**Animación**:
Movimientos fluidos pero precisos (300-400ms) con easing suave (ease-out). Gradientes de fondo en animación continua (10-15s loop). Partículas flotantes en el fondo que se mueven con parallax. Elementos que entran con fade + scale desde 0.95 a 1, combinado con glow que se intensifica. Efectos de "typing" para texto de código.

**Sistema Tipográfico**:
- **Display**: Orbitron Bold (700) para títulos principales, tamaños 52-68px, text-shadow con glow
- **Headings**: Exo 2 SemiBold (600) para subtítulos, tamaños 26-34px
- **Body**: Inter Regular (400) para texto corrido, 16px, line-height 1.6, color rgba(255,255,255,0.85)
- **Code**: Fira Code Medium (500) para tecnologías y snippets, 15px, con ligaduras activadas
- **Hierarchy**: Diferenciación mediante glow y color además de tamaño; títulos con gradiente de texto
</text>
<probability>0.09</probability>
</response>
