<script lang="ts">
	import ulises from "$lib/assets/Ulises.jpeg"
  import Footer from "$lib/comps/Footer.svelte";
  import LinkBar from "$lib/comps/LinkBar.svelte";
  import TopNav from "$lib/comps/TopNav.svelte";

	interface Props
	{

	}

	const {}: Props = $props();
</script>

<svelte:head>
	<title>Ulimaths – Acerca de</title>

	<meta name="description" content="Cursos de matemáticas">

	<link rel="canonical" href="https://ulimaths.com">

	<meta property="og:type" content="website">
	<meta property="og:title" content="Ulimaths">
	<meta property="og:description" content="Cursos de matemáticas">
	<meta property="og:url" content="https://ulimaths.com">
	<meta property="og:image" content="https://ulimaths.com/brand/logo.png">
	<meta property="og:image:width" content="1200">
	<meta property="og:image:height" content="630">
	<meta property="og:site_name" content="Ulimaths">

	<meta name="twitter:card" content="summary_large_image">
	<meta name="twitter:title" content="Ulimaths">
	<meta name="twitter:description" content="Cursos de matemáticas">
	<meta name="twitter:image" content="https://ulimaths.com/brand/logo.png">
</svelte:head>


<div class="wrapper">
	<div class="container">
		<TopNav />

		<main class="box">
			<div class="info">
				<div class="image">
					<img
						src={ulises}
						alt="Ulises Ramírez"
						draggable="false"
					>
				</div>

				<div class="data">
					<h1>Ulises Ramírez</h1>

					<!-- <LinkBar /> -->
				</div>

			</div>

			<div class="content">
				<p>Ulises Ramírez Carmona nació en la Ciudad de México en 1992, realizó sus estudios en la Universidad Nacional Autónoma de México (UNAM), donde obtuvo el título de Ingeniero Mecatrónico con mención honorífica, y posteriormente el grado de maestría en Ingeniería Eléctrica. Su tesis de maestría consistió en diseñar un controlador para maximizar la producción de biogás en un reactor continuo tipo tanque agitado de segundo orden (CSTR), lo cual resultó en la publicación de tres artículos en congresos nacionales e internacionales reconocidos. Actualmente, está cursando un Doctorado en Ingeniería Ferroviaria en TU Berlín (Technische Universität Berlin), donde su investigación se centra en la identificación de fallas en infraestructura ferroviaria utilizando técnicas basadas en modelos y datos.</p>

				<p>En el ámbito de la docencia, imparte clases de Análisis Numérico en la Facultad de Ingeniería de la UNAM, donde implementó estrategias innovadoras para mejorar el proceso de enseñanza. Uno de sus esfuerzos se materializó en un Proyecto PAPIME y en la publicación de un artículo para un congreso internacional en materia educativa. Dicho proyecto consistió en la implementación de un bot para la evaluación formativa de la asignatura, el cual permite que los estudiantes puedan generar reactivos sobre temas de su interés, obtener retroalimentación en tiempo real sobre su desempeño al resolver dichos reactivos, y les brinda las soluciones paso a paso para reforzar el proceso de aprendizaje.</p>

				<p>En lo que respecta al sector ferroviario, trabajó durante 4 años en la Dirección de Estadística Ferroviaria de la Agencia Reguladora del Transporte Ferroviario (ARTF), donde logró automatizar la generación y publicación de informes estadísticos, lo que tuvo un importante impacto en el Sector Ferroviario Mexicano. Entre los aspectos destacados de su participación se encuentran los siguientes: en conjunto con el SAT, desarrolló el modelo de Complemento Carta Porte Ferroviario; estandarizó y publicó el Sistema Nacional de Indicadores Ferroviarios; y realizó la publicación de la primera Encuesta Nacional de Usuarios del Sector Ferroviario.</p>

				<p>Posteriormente, ingresó a la empresa Ecourba, en la cual tuvo una participación destacada como Asesor Técnico Ferroviario en el proyecto del Tren Maya. En esta etapa, coordinó a un grupo de especialistas para generar soluciones técnicas para la SEDENA, resaltando su labor en la consolidación y liderazgo de un equipo de cerca de 40 personas encargado de integrar y validar el Proyecto Ejecutivo de los tramos 5 Norte, 6 y 7, abarcando análisis específicos de infraestructura como cambios de vía, balasto, durmientes y rieles. Posteriormente, fungió como Coordinador de Proyecto Geométrico para la Ingeniería Básica del Tren AIFA-Pachuca, donde evaluó y validó trazos, estableció metodologías de diseño, concilió parámetros con DEFENSA y la ARTF, y desarrolló algoritmos de automatización de tareas mediante Python.</p>

				<p>Actualmente, se desempeña como Director de Mantenimiento Ferroviario en Ecourba. En este cargo, además de liderar los trabajos del área, impulsa propuestas tecnológicas para el monitoreo e inspección de vías, diseña esquemas para automatizar el procesamiento de grandes volúmenes de datos provenientes de campañas de auscultación y genera publicaciones técnicas enfocadas en metodologías para el diseño y conservación de la infraestructura ferroviaria.</p>
			</div>
		</main>

		<Footer slim />
	</div>
</div>

<style lang="less">
	@import (reference) "../../lib/styles/vars.less";

	.wrapper
	{
		display: flex;
		
		width: 100%;

		.desktop({
			height: 100%;
		});
	}

	.container
	{
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		width: 100%;
		height: 100%;
	}

	.box
	{
		display: flex;
		flex-direction: column;
		align-items: start;
		justify-content: center;
		
		padding: @pad;
		gap: @pad;

		height: 100%;

		.desktop({
			flex-direction: row;
			padding-bottom: 0;
			overflow-y: scroll;
		});

		.maxWidth();

		.info
		{
			height: 100%;

			.image
			{

			}

			.data
			{
				display: flex;
				flex-direction: column;
				align-items: center;
				justify-content: center;
				gap: .5em;

				h1 {
					margin: 0;
					white-space: nowrap;
				}
			}
		}

		.content
		{
			height: 100%;

			display: flex;
			flex-direction: column;
			gap: 1em;

			padding-bottom: @pad;

			.desktop({
				overflow-y: scroll;
			});

			p
			{
				margin: 0;
				text-align: justify;
			}
		}
	}

</style>