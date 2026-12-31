# ¡Marche un chori!

**Jugalo en [marcheunchori.com.ar](https://www.marcheunchori.com.ar/)**

Juego de carribar argentino para el navegador, pensado para el celular. Llegan clientes, se arma fila y hay que cocinar a punto, armar solo lo que pide cada comanda y servir antes de que se vayan.

## Menú

- **Comida:** choripán, morcipán, vacío, lomito, milanesa, hamburguesa común o rebozada y superpancho
- **Papas:** cono con sal, solo, con cheddar o con kétchup
- **Bebida:** fernet, americano, birra de 500 y liso

## Qué tiene

- Tutorial jugable, que se puede saltear
- Personaje y carri personalizables
- Imagen del resultado para compartir
- Radio con cinco géneros y diez temas originales, tocados con Web Audio
- Progreso guardado en el dispositivo y tienda de mejoras
- Cuenta opcional con Google, partida en la nube y ranking semanal e histórico
- Alegría del puesto, plantitas, garrafa, limpieza, bromatología y ayudantes
- Nota del 1 al 10 por noche: precisión, rapidez y clientes atendidos. El ranking semanal suma las noches aprobadas y el histórico guarda la mejor nota
- Un imprevisto por noche: un perro que quiere la carne de la plancha, un ladrón que se espanta a chorizazos o bromatología
- Pedidos por celular desde la noche 7, con Chorivolando, una app de reparto inventada

## Cómo correrlo

No tiene dependencias ni build. Abrí `index.html` en el navegador.

## Cómo publicarlo en Vercel

Importá el repositorio, elegí **Other** como framework y dejá vacío el comando de build.

## Tecnología

HTML, CSS y JavaScript en un solo archivo. Los gráficos se dibujan en Canvas 2D y los sonidos se generan con Web Audio. Las cuentas y el ranking usan Supabase (`supabase.js` es la librería oficial, versión 2.121.0). La clave que figura en el código es la pública: los permisos se controlan en la base con RLS y funciones. Las tipografías vienen de Google Fonts.

## Próximos pasos

- Parejas, familias y equipos con pedidos grandes
- Reputación, eventos y premios
- Otros lugares del país, con su propio menú y estética

El juego muestra bebidas alcohólicas: para mayores de 18.

Hecho por [Seba Barrios](https://www.linkedin.com/in/roberto-sebastian-barrios). © 2026, todos los derechos reservados (ver `LICENSE`).

## Cómo se trabaja

- `main`: lo que juega la gente en www.marcheunchori.com.ar.
- `pruebas`: los cambios nuevos se prueban acá. Fuera de la dirección real no hay cuentas ni ranking, y aparece un panel de prueba (`pruebas.js`) para saltar a cualquier noche.
- Cuando un cambio está aprobado, `pruebas` se une a `main`.
