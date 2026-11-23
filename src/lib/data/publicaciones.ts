// Publicaciones que se muestran en la página "Acerca de".
//
// Para agregar una publicación, copia un bloque y edítalo. El orden dentro del archivo
// no importa: la página agrupa por tipo y ordena del año más reciente al más antiguo.
//
// - cita: referencia APA 7 sin la URL. El texto entre *asteriscos* se muestra en cursivas
//   y el nombre "Ramírez-Carmona, U." / "Ramírez Carmona, U." se pone en negritas solo.
// - enlace: botón que aparece debajo de la cita (DOI, PDF, Artículo, Memorias, Libro...).
// - area: etiqueta corta que se muestra junto al enlace.

export type TipoPublicacion =
	| "capitulo"
	| "congreso-internacional"
	| "congreso-nacional"
	| "tesis";

export interface Publicacion
{
	anio: number
	tipo: TipoPublicacion
	area: string
	cita: string
	enlace?: {
		url: string
		etiqueta: string
	}
}

export const publicaciones: Publicacion[] = [
	{
		anio: 2026,
		tipo: "congreso-internacional",
		area: "Ferroviario",
		cita: "Ramírez-Carmona, U., Guerrero-Fernández, J. A., & Camacho-Alcocer, D. (2026). Designing the target neutral temperature for continuous welded rail via CUTHI-IDW spatial interpolation of climatological data. En J. Pombo (Ed.), *Proceedings of the Seventh International Conference on Railway Technology: Research, Development and Maintenance* (Civil-Comp Conferences, Vol. 15, Artículo 4.6). Civil-Comp Press.",
		enlace: { url: "https://doi.org/10.4203/ccc.15.4.6", etiqueta: "DOI" },
	},
	{
		anio: 2026,
		tipo: "capitulo",
		area: "Ferroviario",
		cita: "Gachuz Ramírez, S. A., & Ramírez-Carmona, U. (2026). Unidad III. Geometría de la vía e infraestructura ferroviaria. En E. Gómez Farías Mata (Coord.), *Sistema ferroviario: Planificación, diseño, operación y regulación para un transporte sostenible y competitivo*. Clúster Ferroviario de Mexicanos en Alemania.",
		enlace: { url: "https://clusterferroviario.org/eventos/presentacion-libro-sistema-ferroviario-2026", etiqueta: "Libro" },
	},
	{
		anio: 2026,
		tipo: "capitulo",
		area: "Ferroviario",
		cita: "Camacho Alcocer, D., & Ramírez-Carmona, U. (2026). Unidad V. Mantenimiento de la estructura ferroviaria. En E. Gómez Farías Mata (Coord.), *Sistema ferroviario: Planificación, diseño, operación y regulación para un transporte sostenible y competitivo*. Clúster Ferroviario de Mexicanos en Alemania.",
		enlace: { url: "https://clusterferroviario.org/eventos/presentacion-libro-sistema-ferroviario-2026", etiqueta: "Libro" },
	},
	{
		anio: 2025,
		tipo: "congreso-nacional",
		area: "Educación",
		cita: "Flores Pérez, A., Salazar Guerrero, E., & Ramírez Carmona, U. (2025). Autoevaluación con aplicaciones móviles: Innovación para fortalecer el aprendizaje de ecuaciones diferenciales y análisis numérico. En *Memoria electrónica del XVIII Congreso Nacional de Investigación Educativa* (pp. 1021–1030). Consejo Mexicano de Investigación Educativa.",
		enlace: { url: "https://comie.org.mx/congreso/memoriaelectronica/v18/doc/CNIE-XVIII-AT18.pdf", etiqueta: "Memorias" },
	},
	{
		anio: 2024,
		tipo: "congreso-internacional",
		area: "Educación",
		cita: "Ramírez Carmona, U., Flores Pérez, A., González Olvera, M. Á., Rodríguez Chávez, R., & Maya Ortiz, P. (2024). Chatbot conversacional para evaluación formativa en la asignatura de análisis numérico. En *Memorias del Congreso Internacional sobre la Enseñanza y Aplicación de las Matemáticas*. Universidad Nacional Autónoma de México, Facultad de Estudios Superiores Cuautitlán.",
		enlace: { url: "https://matematicasfesc.cuautitlan.unam.mx/Memorias/Congreso16/images/Libro%20Matem%C3%A1ticas%202024.pdf", etiqueta: "Memorias" },
	},
	{
		anio: 2023,
		tipo: "capitulo",
		area: "Ferroviario",
		cita: "Rodríguez-Pretelín, A., & Ramírez-Carmona, U. (2023). Seguridad y exposición al riesgo en el Sistema Ferroviario Mexicano. En E. Gómez Farías Mata (Coord.), *Clúster Ferroviario de Mexicanos en Alemania: Por una movilidad y transporte sostenible en el futuro para México*.",
		enlace: { url: "https://www.amazon.com.mx/dp/B0CLKXGZKF", etiqueta: "Libro" },
	},
	{
		anio: 2019,
		tipo: "congreso-nacional",
		area: "Control",
		cita: "Ramírez-Carmona, U., & Moreno, J. A. (2019). Búsqueda rápida de extremos para un sistema de primer orden. En *Memorias del Congreso Nacional de Control Automático* (pp. 530–534). Asociación de México de Control Automático.",
		enlace: { url: "https://revistadigital.amca.mx/busqueda-rapida-de-extremos-para-un-sistema-de-primer-orden/", etiqueta: "Artículo" },
	},
	{
		anio: 2018,
		tipo: "congreso-internacional",
		area: "Control",
		cita: "Ramírez-Carmona, U., Moreno, J. A., & Vargas, A. (2018). Fast extremum seeking for bioreactors using a variable structure control approach. En *2018 15th International Workshop on Variable Structure Systems (VSS)* (pp. 337–342). IEEE.",
		enlace: { url: "https://doi.org/10.1109/VSS.2018.8460269", etiqueta: "DOI" },
	},
	{
		anio: 2018,
		tipo: "congreso-nacional",
		area: "Control",
		cita: "Ramírez-Carmona, U., Moreno, J. A., & Vargas, A. (2018). Fast extremum seeking para un biorreactor tipo CSTR. En *Memorias del Congreso Nacional de Control Automático* (pp. 552–557). Asociación de México de Control Automático.",
		enlace: { url: "https://revistadigital.amca.mx/fast-extremum-seeking-para-un-biorreactor-tipo-cstr/", etiqueta: "Artículo" },
	},
	{
		anio: 2018,
		tipo: "tesis",
		area: "Control",
		cita: "Ramírez Carmona, U. (2018). *Fast extremum seeking for bioreactors using a variable structure control approach* [Tesis de maestría, Universidad Nacional Autónoma de México]. Repositorio DGB-UNAM.",
		enlace: { url: "https://ru.dgb.unam.mx/bitstream/20.500.14330/TES01000780395/3/0780395.pdf", etiqueta: "PDF" },
	},
	{
		anio: 2016,
		tipo: "tesis",
		area: "Mecatrónica",
		cita: "Fernández Bobadilla, H. A., Torres Landín, I. J., & Ramírez Carmona, U. (2016). *Diseño, construcción y control de una aeronave tipo dron* [Tesis de licenciatura, Universidad Nacional Autónoma de México]. Repositorio DGB-UNAM.",
		enlace: { url: "https://ru.dgb.unam.mx/bitstream/20.500.14330/TES01000745502/3/0745502.pdf", etiqueta: "PDF" },
	},
];
