<script lang="ts">
	import type { PageProps } from "./$types";
	import TopNav from "$lib/comps/TopNav.svelte";
	import Footer from "$lib/comps/Footer.svelte";

	const { data }: PageProps = $props();

	const description = "Cursos de Análisis Numérico y Programación de Métodos Numéricos: teoría, ejemplos resueltos y código en Python.";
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
</style>
