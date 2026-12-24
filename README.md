<div align="center">

<img src="imagenes/logo.png" alt="Miau Focus" width="128" height="128">

# Miau Focus para Cinnamon

**Un temporizador de estudio en tu panel, con un gato que te acompaña.**

Gratis · Sin anuncios · Funciona sin internet

![Versión](https://img.shields.io/badge/versión-0.0.1-60AEF5?style=flat-square)
![Cinnamon](https://img.shields.io/badge/Cinnamon-6.8-DC682E?style=flat-square&logo=cinnamon&logoColor=white)
![Linux Mint](https://img.shields.io/badge/Linux%20Mint-applet-86BE43?style=flat-square&logo=linuxmint&logoColor=white)
![Idiomas](https://img.shields.io/badge/idiomas-15-8E7CC3?style=flat-square)
![Licencia](https://img.shields.io/badge/licencia-GPL--3.0-E4572E?style=flat-square)
![Privacidad](https://img.shields.io/badge/datos%20recopilados-0-2E7D32?style=flat-square)

[**Instalar**](#instalar) · [La app para Android](https://github.com/Zuzk1/miau-focus) · [English](#in-english)

<br>

<img src="imagenes/gatito.webp" alt="El gato de Miau Focus moviéndose en la ventana del applet" width="316">

</div>

---

## Qué es

Miau Focus es un applet para el escritorio Cinnamon. Le dices a qué hora empiezas y a qué hora terminas, y reparte ese tiempo en 4 bloques de enfoque y 3 descansos. Sin puntos, rachas ni castigos.

> **Estado:** primera versión, en pruebas. Todavía no está en Cinnamon Spices.

## Cómo se ve

<div align="center">

| Elige tu horario | Enfócate | Descansa |
|:---:|:---:|:---:|
| <img src="imagenes/elegir.png" alt="Ventana para elegir la hora de inicio y de fin" width="250"> | <img src="imagenes/enfoque.png" alt="Bloque de enfoque en marcha" width="250"> | <img src="imagenes/descanso.png" alt="Descanso en marcha" width="250"> |

</div>

## Características

- **Por horario**: Cambia las horas con las flechas, con la rueda del mouse o con doble clic para escribirlas.
- **Un gato con vida**: Mueve las orejas y la cola, ladea la cabeza y se estira. Mientras estudias se mueve menos, para no distraerte.
- **Qué estudias**: Escribe tu tarea, si quieres.
- **Tiempo en el panel**: Mira cuánto falta sin abrir la ventana.
- **Pausa y reanuda**: Cuando lo necesites.
- **Avisos y sonido**: Al terminar cada bloque, los dos opcionales.
- **15 idiomas**: Español, inglés, portugués (PT y BR), francés, italiano, alemán, neerlandés, polaco, noruego, ruso, turco, japonés, coreano y chino.

## Colores

Usa el que quieras, o uno de los 27 de los temas de Miau Focus:

<div align="center">

<img src="imagenes/colores.png" alt="Los 27 colores de Miau Focus" width="468">

</div>

## Instalar

Copia y pega en la terminal:

```bash
git clone https://github.com/Zuzk1/miau-focus-cinnamon.git
mkdir -p ~/.local/share/cinnamon/applets
cp -r miau-focus-cinnamon/miau-focus@zuzk1/files/miau-focus@zuzk1 ~/.local/share/cinnamon/applets/
cinnamon-xlet-makepot -i ~/.local/share/cinnamon/applets/miau-focus@zuzk1
```

Después abre **Configuración del sistema → Applets**, busca **Miau Focus** y agrégalo al panel.

## Privacidad

- No se conecta a internet.
- Sin cuentas, sin anuncios, sin rastreo.
- Tu tarea y tus ajustes se guardan solo en tu computadora.

## Requisitos

- Cinnamon. Está probado en la versión 6.8, en Linux Mint 27.
- En una computadora lenta puedes apagar la animación en **Configurar → Animar el gatito**.

## In English

Miau Focus is a quiet study timer for the Cinnamon panel, with a cat that keeps you company. Choose when you start and when you finish, and it splits the time into 4 focus blocks and 3 breaks. It works offline, collects no data and is available in 15 languages. To install it, run the commands [above](#instalar) and add it from **System Settings → Applets**.

## Créditos

Hecho por [Zuzk1](https://github.com/Zuzk1), a partir de su app [Miau Focus](https://github.com/Zuzk1/miau-focus).

## Licencia

El código es software libre bajo la [GPL-3.0](LICENSE): puedes usarlo, estudiarlo y modificarlo, y si lo compartes debe seguir siendo libre. El nombre, el logo y el gato de Miau Focus son de Zuzk1.
