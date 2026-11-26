<script lang="ts">
	import ulises from "$lib/assets/Ulises.jpeg";
	import Footer from "$lib/comps/Footer.svelte";
	import LinkBar from "$lib/comps/LinkBar.svelte";
	import Publicaciones from "$lib/comps/Publicaciones.svelte";
	import TopNav from "$lib/comps/TopNav.svelte";
	import { publicaciones } from "$lib/data/publicaciones";

	const descripcion = "Semblanza y publicaciones de Ulises Ramírez Carmona, profesor de Análisis Numérico en la Facultad de Ingeniería de la UNAM.";
</script>

<svelte:head>
	<title>Ulimaths – Acerca de</title>

	<meta name="description" content={descripcion}>

	<link rel="canonical" href="https://ulimaths.com/acerca-de/">

	<meta property="og:type" content="profile">
	<meta property="og:title" content="Ulises Ramírez Carmona – Ulimaths">
	<meta property="og:description" content={descripcion}>
	<meta property="og:url" content="https://ulimaths.com/acerca-de/">
	<meta property="og:image" content="https://ulimaths.com/brand/logo.png">
	<meta property="og:image:width" content="1200">
	<meta property="og:image:height" content="630">
	<meta property="og:site_name" content="Ulimaths">

	<meta name="twitter:card" content="summary_large_image">
	<meta name="twitter:title" content="Ulises Ramírez Carmona – Ulimaths">
	<meta name="twitter:description" content={descripcion}>
	<meta name="twitter:image" content="https://ulimaths.com/brand/logo.png">
</svelte:head>


<div class="wrapper">
	<div class="container">
		<TopNav />

		<main class="pagina">
			<aside class="perfil">
				<img
					class="foto"
					src={ulises}
					alt="Ulises Ramírez Carmona"
					width="960"
					height="1280"
					draggable="false"
				>

				<h1>Ulises Ramírez Carmona</h1>

				<ul class="grados">
					<li>Maestro en Ingeniería Eléctrica, Campo Control, FI UNAM</li>
					<li>Ingeniero Mecatrónico, FI UNAM</li>
				</ul>

				<div class="enlaces">
					<LinkBar />
				</div>

				<nav class="indice" aria-label="En esta página">
					<a href="#semblanza">Semblanza</a>
					<a href="#publicaciones">Publicaciones ({publicaciones.length})</a>
				</nav>
			</aside>

			<div class="contenido">
				<section id="semblanza">
					<h2>Semblanza</h2>

					<p>Ulises Ramírez Carmona nació en la Ciudad de México en 1992, realizó sus estudios en la Universidad Nacional Autónoma de México (UNAM), donde obtuvo el título de Ingeniero Mecatrónico con mención honorífica, y posteriormente el grado de maestría en Ingeniería Eléctrica. Su tesis de maestría consistió en diseñar un controlador para maximizar la producción de biogás en un reactor continuo tipo tanque agitado de segundo orden (CSTR), lo cual resultó en la publicación de tres artículos en congresos nacionales e internacionales reconocidos. Actualmente, está cursando un Doctorado en Ingeniería Ferroviaria en TU Berlín (Technische Universität Berlin), donde su investigación se centra en la identificación de fallas en infraestructura ferroviaria utilizando técnicas basadas en modelos y datos.</p>

					<p>En el ámbito de la docencia, imparte clases de Análisis Numérico en la Facultad de Ingeniería de la UNAM, donde implementó estrategias innovadoras para mejorar el proceso de enseñanza. Uno de sus esfuerzos se materializó en un Proyecto PAPIME, que consistió en la implementación de un bot para la evaluación formativa de la asignatura, el cual permite que los estudiantes puedan generar reactivos sobre temas de su interés, obtener retroalimentación en tiempo real sobre su desempeño al resolver dichos reactivos, y les brinda las soluciones paso a paso para reforzar el proceso de aprendizaje. Asimismo, ha realizado publicaciones en materia de investigación educativa en congresos nacionales e internacionales.</p>

					<p>En lo que respecta al sector ferroviario, trabajó durante 4 años en la Dirección de Estadística Ferroviaria de la Agencia Reguladora del Transporte Ferroviario (ARTF), donde logró automatizar la generación y publicación de informes estadísticos, lo que tuvo un importante impacto en el Sector Ferroviario Mexicano. Entre los aspectos destacados de su participación se encuentran los siguientes: en conjunto con el SAT, desarrolló el modelo de Complemento Carta Porte Ferroviario; estandarizó y publicó el Sistema Nacional de Indicadores Ferroviarios; y realizó la publicación de la primera Encuesta Nacional de Usuarios del Sector Ferroviario.</p>

					<p>Posteriormente, ingresó a la empresa Ecourba, en la cual tuvo una participación destacada como Asesor Técnico Ferroviario en el proyecto del Tren Maya. En esta etapa, coordinó a un grupo de especialistas para generar soluciones técnicas para la SEDENA, resaltando su labor en la consolidación y liderazgo de un equipo de cerca de 40 personas encargado de integrar y validar el Proyecto Ejecutivo de los tramos 5 Norte, 6 y 7, abarcando análisis específicos de infraestructura como cambios de vía, balasto, durmientes y rieles. Posteriormente, fungió como Coordinador de Proyecto Geométrico para la Ingeniería Básica del Tren AIFA-Pachuca, donde evaluó y validó trazos, estableció metodologías de diseño, concilió parámetros con DEFENSA y la ARTF, y desarrolló algoritmos de automatización de tareas mediante Python.</p>

					<p>Actualmente, se desempeña como Director de Mantenimiento Ferroviario en Ecourba. En este cargo, además de liderar los trabajos del área, impulsa propuestas tecnológicas para el monitoreo e inspección de vías, diseña esquemas para automatizar el procesamiento de grandes volúmenes de datos provenientes de campañas de auscultación y genera publicaciones técnicas enfocadas en metodologías para el diseño y conservación de la infraestructura ferroviaria.</p>
				</section>

				<section id="publicaciones">
					<h2>Publicaciones</h2>

					<Publicaciones />
				</section>
			</div>
		</main>

		<Footer slim centered />
	</div>
</div>

<style lang="less">
	@import (reference) "../../lib/styles/vars.less";

	// Altura del encabezado fijo (logo de 2em + relleno de .75em arriba y abajo)
	@navAlto: 3.5rem;

	// Al saltar a #semblanza o #publicaciones, el título no queda debajo del encabezado
	section
	{
		scroll-margin-top: calc(@navAlto + 1em);
	}

	.wrapper
	{
		display: flex;
		width: 100%;
	}

	.container
	{
		display: flex;
		flex-direction: column;
		align-items: center;
		width: 100%;
	}

	.pagina
	{
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: @pad;

		width: 100%;
		max-width: 1100px;
		padding: @pad;

		.desktop({
			grid-template-columns: 220px minmax(0, 1fr);
			gap: 3em;
		});
	}

	.perfil
	{
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: .75em;

		text-align: center;

		.desktop({
			position: sticky;
			top: calc(@navAlto + @pad);
			align-self: start;
			align-items: flex-start;
			text-align: left;
		});

		.foto
		{
			width: 160px;
			height: auto;
			aspect-ratio: 3 / 4;
			object-fit: cover;
			border-radius: 12px;

			.desktop({
				width: 100%;
			});
		}

		h1
		{
			margin: .25em 0 0;
			font-size: 1.4em;
			line-height: 1.2;
		}

		.grados
		{
			display: flex;
			flex-direction: column;
			gap: .4em;

			margin: 0;
			padding: 0;
			list-style: none;

			font-family: "Inter", sans-serif;
			font-size: .8em;
			line-height: 1.4;
			color: @fg3;
		}

		.enlaces
		{
			width: 100%;
			font-size: 1.1em;

			:global(ul)
			{
				justify-content: center;
				flex-wrap: wrap;

				.desktop({
					justify-content: flex-start;
				});
			}
		}

		.indice
		{
			display: flex;
			justify-content: center;
			gap: 1em;

			width: 100%;
			padding-top: .75em;
			border-top: 1px solid @gr2;

			font-family: "Inter", sans-serif;
			font-size: .8em;

			.desktop({
				flex-direction: column;
				gap: .4em;
			});

			a
			{
				cursor: pointer;
			}
		}
	}

	.contenido
	{
		min-width: 0;
		font-size: 1.25em;

		section
		{
			scroll-margin-top: 1em;
		}

		section + section
		{
			margin-top: 2em;
		}

		h2
		{
			margin: 0 0 .75em;
			padding-bottom: .3em;
			border-bottom: 1px solid @gr2;
			font-size: 1.1em;
		}

		p
		{
			margin: 0 0 1em;
			line-height: 1.55;
			text-align: justify;
			hyphens: auto;
		}
	}
</style>
