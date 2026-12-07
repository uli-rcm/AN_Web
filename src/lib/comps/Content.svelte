<script lang="ts">
  import type {
  	Subtopic,
    Topic,
  } from "$lib/types/course";

	interface Props
	{
		topic: Pick<Topic, "id" | "title">
		subtopic: Subtopic
		unit?: string
	}

	const { topic, subtopic, unit = "" }: Props = $props();

	let contenedor: HTMLDivElement;

	async function copiar(texto: string)
	{
		try
		{
			await navigator.clipboard.writeText(texto);
			return true;
		}
		catch
		{
			// Respaldo para navegadores sin acceso al portapapeles
			const area = document.createElement("textarea");
			area.value = texto;
			area.setAttribute("readonly", "");
			area.style.position = "fixed";
			area.style.opacity = "0";
			document.body.append(area);
			area.select();
			const ok = document.execCommand("copy");
			area.remove();
			return ok;
		}
	}

	// Botones «Copiar» de las celdas de código (vienen dentro del contenido en HTML)
	$effect(() => {
		const alHacerClic = async (evento: MouseEvent) => {
			const boton = (evento.target as Element | null)?.closest<HTMLButtonElement>(".nb-copy");
			const codigo = boton?.closest(".nb-cell")?.querySelector("pre code");

			if (!boton || !codigo)
				return;

			const ok = await copiar(codigo.textContent ?? "");
			boton.textContent = ok ? "¡Copiado!" : "No se pudo copiar";
			boton.classList.toggle("copiado", ok);

			clearTimeout(Number(boton.dataset.espera));
			boton.dataset.espera = String(setTimeout(() => {
				boton.textContent = "Copiar";
				boton.classList.remove("copiado");
			}, 2000));
		};

		contenedor.addEventListener("click", alHacerClic);
		return () => contenedor.removeEventListener("click", alHacerClic);
	});
</script>

<main id="article-content" class="content-wrapper">
	<div class="content-container" bind:this={contenedor}>
		<code>{unit || "Tema"} {topic.title}</code>

		<h1>{subtopic.title}</h1>

		{#if subtopic.hasVideo}
			<iframe
				src="{subtopic.videoLink}"
				title="YouTube video player" 
				frameborder="0" 
				allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
				referrerpolicy="strict-origin-when-cross-origin" 
				allowfullscreen
			>		
			</iframe>
		{/if}

		{@html subtopic.content}
	</div>
</main>

<style lang="less">
	@import (reference) "../styles/vars.less";

	iframe
	{
		width: 100%;
		height: 400px;
	}

	.content-wrapper
	{
		.hideScrollbar();

		padding-block: .5em 2.5em;
		
		width: 100%;
		min-width: 0;

		height: 100%;
		padding-inline: .125em;

		overflow-y: scroll;
		overflow-x: none;
	}
	
	.content-container
	{
		.card();

		font-size: 1.25em;

		width: 100%;

		// Imágenes: tamaño natural sin rebasar el ancho ni crecer de más
		:global(img)
		{
			display: block;
			width: auto;
			max-width: 100%;
			height: auto;
			max-height: 480px;
			margin: 1em auto;
		}

		// Bloques (definiciones, teoremas, ejemplos) con separación interna
		:global(blockquote)
		{
			margin-block: 1em;
		}

		:global(blockquote > * + *)
		{
			margin-top: .6em;
		}

		// ---------- Cuadernos de Python: celdas de código y salidas ----------

		counter-reset: celda;

		--code-bg: #F6F8FA;
		--code-fg: #24292F;
		--code-border: #D0D7DE;
		--code-num: #8C959F;
		--out-bg: #EFF1F3;
		--tok-kw: #CF222E;
		--tok-str: #0A3069;
		--tok-com: #6E7781;
		--tok-num: #0550AE;
		--tok-fn: #8250DF;
		--tok-bi: #953800;

		@media (prefers-color-scheme: dark)
		{
			--code-bg: #161B22;
			--code-fg: #E6EDF3;
			--code-border: #30363D;
			--code-num: #6E7681;
			--out-bg: #20252C;
			--tok-kw: #FF7B72;
			--tok-str: #A5D6FF;
			--tok-com: #8B949E;
			--tok-num: #79C0FF;
			--tok-fn: #D2A8FF;
			--tok-bi: #FFA657;
		}

		// Celda: encabezado ("Celda n" y botón Copiar) y código con números de línea
		:global(.nb-cell)
		{
			counter-increment: celda;
			margin: 1.2em 0 1em;
			border: 1px solid var(--code-border);
			border-radius: 8px;
			background-color: var(--code-bg);
			overflow: hidden;
		}

		:global(.nb-head)
		{
			display: flex;
			align-items: center;
			justify-content: space-between;
			gap: 1em;
			padding: .3em .45em .3em 1em;
			border-bottom: 1px solid var(--code-border);
			font-family: "Inter", sans-serif;
			font-size: .62em;
			color: var(--tok-com);
		}

		:global(.nb-label::after)
		{
			content: " " counter(celda);
		}

		:global(.nb-copy)
		{
			all: unset;
			box-sizing: border-box;
			padding: .3em .8em;
			border: 1px solid var(--code-border);
			border-radius: 6px;
			background-color: @bg;
			color: @fg;
			cursor: pointer;
			white-space: nowrap;

			&:hover
			{
				border-color: @darkBlue;
			}

			&:focus-visible
			{
				outline: 2px solid @darkBlue;
				outline-offset: 1px;
			}
		}

		:global(.nb-copy.copiado)
		{
			border-color: #1A7F37;
			color: #1A7F37;
		}

		:global(pre.nb-code),
		:global(pre.nb-output)
		{
			font-family: ui-monospace, "Cascadia Code", "Source Code Pro", Menlo, Consolas, monospace;
			font-size: .74em;
			line-height: 1.55;
			tab-size: 4;
		}

		:global(pre.nb-code)
		{
			margin: 0;
			padding: .8em 1.1em .8em 0;
			overflow-x: auto;
			color: var(--code-fg);
		}

		:global(pre.nb-code code)
		{
			counter-reset: linea;
		}

		:global(.ln)
		{
			counter-increment: linea;
		}

		// El número de línea no se selecciona ni se copia
		:global(.ln::before)
		{
			content: counter(linea);
			display: inline-block;
			box-sizing: border-box;
			width: 3.4em;
			padding-right: 1.3em;
			text-align: right;
			color: var(--code-num);
			user-select: none;
		}

		// Salidas de una celda: un solo bloque pegado al código
		:global(.nb-salida)
		{
			margin: 0;
			border-left: 4px solid @darkBlue;
			background-color: var(--out-bg);
			color: @fg;
		}

		:global(pre.nb-output)
		{
			padding: .9em 1.1em;
			max-height: 28em;
			overflow: auto;
		}

		:global(.nb-salida-mate)
		{
			padding: .1em 1.1em;
			overflow-x: auto;
		}

		:global(.nb-salida-figura)
		{
			padding: .1em 1.1em .4em;
		}

		:global(.nb-cell + .nb-salida)
		{
			margin-top: -.6em;
			border-top-right-radius: 8px;
		}

		:global(.nb-cell + .nb-salida::before)
		{
			content: "Salida " counter(celda);
			display: block;
			margin-bottom: .35em;
			font-family: "Inter", sans-serif;
			font-size: .8em;
			color: @fg3;
		}

		:global(.nb-cell + .nb-salida-mate::before),
		:global(.nb-cell + .nb-salida-figura::before)
		{
			margin-top: .8em;
			font-size: .6em;
		}

		:global(.tok-kw) { color: var(--tok-kw); }
		:global(.tok-str) { color: var(--tok-str); }
		:global(.tok-com) { color: var(--tok-com); font-style: italic; }
		:global(.tok-num) { color: var(--tok-num); }
		:global(.tok-fn) { color: var(--tok-fn); }
		:global(.tok-bi) { color: var(--tok-bi); }

		// Código dentro del texto (`numpy`, `def`, …)
		:global(p code),
		:global(li code),
		:global(td code)
		{
			padding: .05em .3em;
			border-radius: 4px;
			background-color: @bg2;
			font-size: .8em;
		}
	}

	.topic
	{

	}

</style>