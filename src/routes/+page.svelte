<script lang="ts">
	import type { PageProps } from "./$types";
	import TopNav from "$lib/comps/TopNav.svelte";
	import Footer from "$lib/comps/Footer.svelte";

	const { data }: PageProps = $props();

	const description = "Cursos de Análisis Numérico y Programación de Métodos Numéricos: teoría, ejemplos resueltos y código en Python.";

	// Bot de Telegram para practicar (obra registrada ante el INDAUTOR)
	const botUrl = "https://t.me/PreguntasAnalisisNumericoBot";
</script>

<svelte:head>
	<title>Ulimaths – Cursos</title>

	<meta name="description" content={description}>

	<link rel="canonical" href="https://ulimaths.com/">

	<meta property="og:type" content="website">
	<meta property="og:title" content="Ulimaths – Cursos">
	<meta property="og:description" content={description}>
	<meta property="og:url" content="https://ulimaths.com/">
	<meta property="og:image" content="https://ulimaths.com/brand/logo.png">
	<meta property="og:image:width" content="1200">
	<meta property="og:image:height" content="630">
	<meta property="og:site_name" content="Ulimaths">

	<meta name="twitter:card" content="summary_large_image">
	<meta name="twitter:title" content="Ulimaths – Cursos">
	<meta name="twitter:description" content={description}>
	<meta name="twitter:image" content="https://ulimaths.com/brand/logo.png">
</svelte:head>

<div class="wrapper">
	<TopNav />

	<main class="home">
		<section class="hero">
			<h1>Cursos</h1>
			<p class="lead">Teoría, ejemplos resueltos y código en Python para aprender métodos numéricos.</p>
		</section>

		<section class="cursos" aria-label="Cursos disponibles">
			{#each data.courses as course}
				<article
					class="curso"
					style:--accent={course.color || "var(--darkBlue)"}
				>
					<header>
						{#if course.icon}
							<span class="icono" aria-hidden="true">{course.icon}</span>
						{/if}

						<div>
							<h2><a href={course.href}>{course.title}</a></h2>
							<p class="meta">
								{course.topics.length} {(course.unit || "Tema").toLowerCase()}s · {course.subtopics} {course.subunits || "subtemas"}
							</p>
						</div>
					</header>

					{#if course.description}
						<p class="desc">{course.description}</p>
					{/if}

					<ol class="temas">
						{#each course.topics as topic}
							<li>
								<a href={topic.href}>
									<span class="num">{topic.number}</span>
									<span>{topic.title}</span>
								</a>
							</li>
						{/each}
					</ol>

					<a class="cta" href={course.href}>
						Comenzar el curso <span aria-hidden="true">→</span>
					</a>
				</article>
			{/each}
		</section>

		<section class="bot" aria-labelledby="bot-titulo">
			<div class="bot-texto">
				<p class="etiqueta">
					<span class="punto" aria-hidden="true"></span>
					Bot de Telegram · Análisis Numérico
				</p>

				<h2 id="bot-titulo">Pon en práctica lo que aprendiste</h2>

				<p class="bot-desc">
					Resuelve preguntas de Análisis Numérico con nuestro chatbot de evaluación formativa
					en Telegram. Escanea el código QR o abre el enlace para comenzar.
				</p>

				<ul class="rasgos">
					<li>Preguntas tipo examen</li>
					<li>Soluciones paso a paso</li>
					<li>Evaluación formativa</li>
				</ul>

				<div class="acciones">
					<a class="bot-cta" href={botUrl} target="_blank" rel="noopener noreferrer">
						Abrir en Telegram <span aria-hidden="true">→</span>
					</a>
					<span class="usuario">@PreguntasAnalisisNumericoBot</span>
				</div>
			</div>

			<figure class="qr">
				<a href={botUrl} target="_blank" rel="noopener noreferrer" aria-label="Abrir el bot de Análisis Numérico en Telegram">
					<img
						src="/bot/qr-telegram.png"
						alt="Código QR para abrir @PreguntasAnalisisNumericoBot en Telegram"
						width="580"
						height="580"
						loading="lazy"
					>
				</a>
				<figcaption>Escanéalo con la cámara de tu celular</figcaption>
			</figure>

			<p class="registro">
				Obra registrada en el Registro Público del Derecho de Autor (INDAUTOR),
				núm. <strong>03-2026-043011561200-01</strong>.
				Autores: Anahí Flores Pérez, Ulises Ramírez Carmona y Oswaldo Ramírez Lara.
				Titular: Universidad Nacional Autónoma de México.
			</p>
		</section>
	</main>

	<Footer centered />
</div>

<style lang="less">
	@import (reference) "../lib/styles/vars.less";

	.wrapper
	{
		display: flex;
		flex-direction: column;

		width: 100%;
		min-height: 100%;
	}

	.home
	{
		display: flex;
		flex-direction: column;
		gap: 2.5em;

		flex: 1;
		width: 100%;
		max-width: 1150px;
		margin-inline: auto;
		padding: @pad;
	}

	.hero
	{
		padding-top: 1em;

		h1
		{
			margin: 0;
			font-size: clamp(3em, 9vw, 5.5em);
			line-height: 1;
			letter-spacing: -.02em;

			// Subrayado con los colores del logo
			&::after
			{
				content: "";
				display: block;
				width: 1.4em;
				height: .1em;
				margin-top: .22em;
				border-radius: 1em;
				background: linear-gradient(90deg, @mag, #00B1F6);
			}
		}

		.lead
		{
			max-width: 32em;
			margin: .7em 0 0;
			font-size: 1.6em;
			line-height: 1.3;
			color: @fg2;
		}
	}

	.cursos
	{
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 430px), 1fr));
		gap: 1.5em;
	}

	.curso
	{
		display: flex;
		flex-direction: column;
		gap: 1em;

		padding: 1.5em 1.6em 1.7em;
		border: 1px solid @bg3;
		border-top: 5px solid var(--accent);
		border-radius: 14px;
		background-color: @bg;
		box-shadow: 0 1px 3px var(--shadow);

		transition: transform .15s, box-shadow .15s;

		&:hover
		{
			transform: translateY(-2px);
			box-shadow: 0 10px 28px var(--shadow);
		}

		header
		{
			display: flex;
			align-items: center;
			gap: 1em;
		}

		h2
		{
			margin: 0;
			font-size: 1.55em;
			line-height: 1.15;

			a
			{
				cursor: pointer;
				text-decoration: none;
			}
		}
	}

	.icono
	{
		flex: none;
		display: grid;
		place-items: center;

		width: 2.4em;
		height: 2.4em;
		border-radius: 12px;

		background-color: var(--accent);
		color: white;

		font-family: "Inter", sans-serif;
		font-size: 1.5em;
		font-weight: 700;
	}

	.meta
	{
		margin: .25em 0 0;
		font-family: "Inter", sans-serif;
		font-size: .85em;
		color: @fg3;
	}

	.desc
	{
		margin: 0;
		font-size: 1.25em;
		line-height: 1.4;
	}

	.temas
	{
		display: flex;
		flex-direction: column;
		gap: .1em;

		margin: 0;
		padding: .6em 0 0;
		border-top: 1px solid @bg3;
		list-style: none;

		font-size: 1.15em;

		a
		{
			display: flex;
			gap: .7em;
			padding: .3em .45em;
			border-radius: 6px;

			cursor: pointer;
			text-decoration: none;

			&:hover
			{
				background-color: @bg2;
			}
		}

		.num
		{
			flex: none;
			min-width: 1.3em;
			padding-top: .2em;

			font-family: "Inter", sans-serif;
			font-size: .8em;
			font-weight: 700;
			color: var(--accent);
		}
	}

	.cta
	{
		align-self: flex-start;
		margin-top: auto;
		padding: .65em 1.2em;
		border-radius: 999px;

		background-color: var(--accent);
		color: white;

		font-family: "Inter", sans-serif;
		font-weight: 600;

		cursor: pointer;
		text-decoration: none;

		&:hover
		{
			filter: brightness(1.12);
		}
	}

	// Recuadro del bot de Telegram
	.bot
	{
		position: relative;
		isolation: isolate;
		overflow: hidden;

		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 1.8em;
		align-items: center;

		padding: 1.8em 1.4em 1.3em;
		border-radius: 18px;

		color: white;
		background:
			radial-gradient(circle at 95% 0%, rgba(254, 0, 255, .32), transparent 45%),
			radial-gradient(circle at 0% 100%, rgba(0, 177, 246, .35), transparent 50%),
			radial-gradient(rgba(255, 255, 255, .12) 1px, transparent 1.4px) 0 0 / 18px 18px,
			linear-gradient(135deg, #06324A 0%, #006B9A 55%, #0089C2 100%);
		box-shadow: 0 18px 40px -18px rgba(0, 50, 80, .6);

		.desktop({
			grid-template-columns: minmax(0, 1fr) auto;
			gap: 2.2em 3.5em;
			padding: 2.6em 3em 1.5em;
		});

		h2
		{
			margin: 0;
			font-size: clamp(1.8em, 4.5vw, 2.6em);
			line-height: 1.1;
			letter-spacing: -.01em;
		}
	}

	.etiqueta
	{
		display: inline-flex;
		align-items: center;
		gap: .55em;

		margin: 0 0 1em;
		padding: .38em .85em;
		border: 1px solid rgba(255, 255, 255, .25);
		border-radius: 999px;
		background-color: rgba(255, 255, 255, .12);

		font-family: "Inter", sans-serif;
		font-size: .8em;
		font-weight: 600;
		letter-spacing: .02em;

		.punto
		{
			width: .55em;
			height: .55em;
			border-radius: 50%;
			background-color: #00B1F6;
			box-shadow: 0 0 0 3px rgba(0, 177, 246, .3);
		}
	}

	.bot-desc
	{
		max-width: 34em;
		margin: .7em 0 0;
		font-size: 1.25em;
		line-height: 1.45;
		color: rgba(255, 255, 255, .9);
	}

	.rasgos
	{
		display: flex;
		flex-wrap: wrap;
		gap: .5em;

		margin: 1.2em 0 0;
		padding: 0;
		list-style: none;

		li
		{
			padding: .32em .8em;
			border: 1px solid rgba(255, 255, 255, .2);
			border-radius: 999px;
			background-color: rgba(255, 255, 255, .08);

			font-family: "Inter", sans-serif;
			font-size: .85em;
			font-weight: 500;

			&::before
			{
				content: "✓";
				margin-right: .45em;
				color: #7FD9FF;
				font-weight: 700;
			}
		}
	}

	.acciones
	{
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: .8em 1.2em;
		margin-top: 1.6em;
	}

	.bot-cta
	{
		display: inline-flex;
		align-items: center;
		gap: .5em;

		padding: .75em 1.4em;
		border-radius: 999px;
		background-color: white;
		color: #005A82;
		box-shadow: 0 8px 20px -6px rgba(0, 0, 0, .35);

		font-family: "Inter", sans-serif;
		font-weight: 700;

		opacity: 1;
		cursor: pointer;
		text-decoration: none;
		transition: transform .15s, box-shadow .15s;

		span
		{
			transition: transform .15s;
		}

		&:hover
		{
			transform: translateY(-1px);
			box-shadow: 0 12px 24px -8px rgba(0, 0, 0, .45);

			span
			{
				transform: translateX(3px);
			}
		}
	}

	.usuario
	{
		font-family: "Inter", sans-serif;
		font-size: .9em;
		color: rgba(255, 255, 255, .8);
		overflow-wrap: anywhere;
	}

	.qr
	{
		justify-self: center;

		display: flex;
		flex-direction: column;
		align-items: center;
		gap: .75em;

		margin: 0;

		a
		{
			display: block;
			padding: 14px;
			border-radius: 18px;
			background-color: white;
			box-shadow: 0 14px 32px -10px rgba(0, 0, 0, .45);

			// Fondo blanco pleno para que el código se lea bien
			opacity: 1;
			cursor: pointer;
			text-decoration: none;
			transition: transform .15s;

			&:hover
			{
				transform: scale(1.02);
			}
		}

		img
		{
			display: block;
			width: 170px;
			height: auto;

			.desktop({
				width: 200px;
			});
		}

		figcaption
		{
			font-family: "Inter", sans-serif;
			font-size: .82em;
			color: rgba(255, 255, 255, .85);
		}
	}

	.registro
	{
		grid-column: 1 / -1;

		margin: 0;
		padding-top: 1.1em;
		border-top: 1px solid rgba(255, 255, 255, .18);

		font-family: "Inter", sans-serif;
		font-size: .78em;
		line-height: 1.55;
		color: rgba(255, 255, 255, .72);

		strong
		{
			color: white;
			font-weight: 600;
			letter-spacing: .02em;
			white-space: nowrap;
		}
	}
</style>
