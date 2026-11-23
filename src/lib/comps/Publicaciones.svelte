<script lang="ts">
	import {
		publicaciones,
		type Publicacion,
		type TipoPublicacion,
	} from "$lib/data/publicaciones";

	const grupos: { tipo: TipoPublicacion, titulo: string }[] = [
		{ tipo: "capitulo", titulo: "Capítulos de libro" },
		{ tipo: "congreso-internacional", titulo: "Artículos en congresos internacionales" },
		{ tipo: "congreso-nacional", titulo: "Artículos en congresos nacionales" },
		{ tipo: "tesis", titulo: "Tesis" },
	];

	function delTipo(tipo: TipoPublicacion): Publicacion[]
	{
		return publicaciones
			.filter(p => p.tipo == tipo)
			.sort((a, b) => b.anio - a.anio);
	}

	function escapar(texto: string): string
	{
		return texto
			.replaceAll("&", "&amp;")
			.replaceAll("<", "&lt;")
			.replaceAll(">", "&gt;");
	}

	// *texto* -> cursivas; el nombre del autor -> negritas
	function formatear(cita: string): string
	{
		return escapar(cita)
			.replace(/\*([^*]+)\*/g, "<em>$1</em>")
			.replace(/Ramírez[- ]Carmona, U\./g, "<strong>$&</strong>");
	}
</script>

<div class="publicaciones">
	{#each grupos as grupo}
		{@const lista = delTipo(grupo.tipo)}
		{#if lista.length}
			<section class="grupo">
				<h3>{grupo.titulo} <span class="cuenta">{lista.length}</span></h3>

				<ol>
					{#each lista as pub}
						<li>
							<span class="anio">{pub.anio}</span>

							<div class="cuerpo">
								<p class="cita">{@html formatear(pub.cita)}</p>

								<div class="meta">
									<span class="area">{pub.area}</span>

									{#if pub.enlace}
										<a
											class="enlace"
											href={pub.enlace.url}
											target="_blank"
											rel="noopener noreferrer"
										>{pub.enlace.etiqueta} ↗</a>
									{/if}
								</div>
							</div>
						</li>
					{/each}
				</ol>
			</section>
		{/if}
	{/each}
</div>

<style lang="less">
	@import (reference) "../styles/vars.less";

	.publicaciones
	{
		display: flex;
		flex-direction: column;
		gap: 1.25em;
	}

	h3
	{
		display: flex;
		align-items: center;
		gap: .5em;

		margin: 0 0 .25em;

		font-size: .8em;
		color: @fg3;

		.cuenta
		{
			font-weight: normal;
			padding: 0 .5em;
			border-radius: 1em;
			background-color: @bg3;
		}
	}

	ol
	{
		list-style: none;
		margin: 0;
		padding: 0;
	}

	// En celular el año va arriba de la cita; en escritorio, en su propia columna.
	li
	{
		padding-block: .75em;
		border-top: 1px solid @gr2;

		.desktop({
			display: grid;
			grid-template-columns: 3em minmax(0, 1fr);
			gap: .9em;
		});
	}

	.anio
	{
		display: block;
		margin-bottom: .2em;

		font-family: "Inter", sans-serif;
		font-size: .8em;
		color: @fg3;

		.desktop({
			margin-bottom: 0;
			padding-top: .3em;
		});
	}

	.cita
	{
		margin: 0;
		line-height: 1.45;
		text-align: justify;
		hyphens: auto;
		overflow-wrap: anywhere;

		:global(strong)
		{
			font-weight: 700;
		}
	}

	.meta
	{
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: .5em;

		margin-top: .4em;

		font-family: "Inter", sans-serif;
		font-size: .7em;
	}

	.area
	{
		padding: .15em .6em;
		border-radius: 4px;
		background-color: @bg2;
		color: @fg2;
	}

	.enlace
	{
		padding: .1em .6em;
		border: 1px solid @gr;
		border-radius: 4px;

		color: @fg2;
		text-decoration: none;
		cursor: pointer;

		&:hover
		{
			border-color: @darkBlue;
		}
	}
</style>
