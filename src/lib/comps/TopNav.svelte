<script lang="ts">
  import { browser } from "$app/environment";
	import logo from "$lib/assets/logo.png";

	interface Props
	{
		children?: any
	}

	const { children }: Props = $props();

	let mobile = $state(false);

	if (browser)
	{
		const mobileMedia = matchMedia("(max-width: 700px)");
		mobile = mobileMedia.matches;
		
		mobileMedia.onchange = e => mobile = e.matches;
	}
</script>

<div class="wrapper">
	<header class="container">
		<div class="left">
			<a href="/">
				<img src={logo} class="logo" 
					alt="Logo"
					draggable=false>
			</a>
		</div>
		<div class="center">
			{#if children && !mobile}
				{@render children()}
			{/if}
		</div>
		<div class="right">
			<nav>
				<ul>
					<li><a href="/">Inicio</a></li>
					<li><a href="/acerca-de">Acerca de</a></li>
				</ul>
			</nav>
		</div>
	</header>
</div>

<style lang="less">
	@import (reference) "../styles/vars.less";

	.wrapper
	{
		.shadow();

		// El encabezado queda fijo arriba en las páginas que se desplazan completas
		// (inicio y «Acerca de»); en las de los cursos solo se desplaza el contenido.
		position: sticky;
		top: 0;

		display: flex;
		justify-content: center;

		width: 100%;

		background-color: @bg;
		z-index: 999;
	}

	.container
	{
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 1em;

		width: 100%;
		max-width: 1300px;
		padding: .75em @pad;
	}

	.logo
	{
		height: 2em;
	}

	nav
	{
		ul
		{
			list-style: none;
			padding: 0;
			margin: 0;

			display: flex;
			align-items: center;
			gap: 1em;
		}
	}

</style>