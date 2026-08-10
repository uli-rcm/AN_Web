<script lang="ts">
  import type { PageProps } from "./$types";
	import logo from "$lib/assets/logo.png";
    import LinkBar from "$lib/comps/LinkBar.svelte";
    import Footer from "$lib/comps/Footer.svelte";

	const { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Ulimaths</title>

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
		<header class="top">
			<img src={logo} class="logo" 
				alt="Logo"
				draggable=false>
		</header>

		<main class="middle">

			<div class="middle-top">
				Cursos de matemáticas
			</div>
			
			<div class="middle-bottom">
				<div class="cursos-container">
					{#each Object.values(data.tree) as course}
						{#if course}
							{@const firstTopic = 
								Object.values(course.topics)[0]!
							}
							{@const firstSubtopic = 
								Object.values(firstTopic.subtopics).find(sub => sub?.number == 1)!
							}

							<a 
								class="reset" 
								href="/cursos/{course.id}/{firstTopic.id}/{firstSubtopic.id}/"
							>{course.title}</a>
						{/if}
					{/each}
				</div>
			</div>
		</main>

		<Footer />
	</div>
</div>

<style lang="less">
	@import (reference) "../lib/styles/vars.less";

	.wrapper
	{
		display: flex;
		// align-items: center;
		// justify-content: center;

		width: 100%;
		height: 100%;

		// background-color: @lightBlue;
	}

	.container
	{
		display: flex;
		flex-direction: column;

		width: 100%;
		gap: 1em;

		border-radius: 2em;

		> *
		{
			padding: @pad;
		}
	}

	.top
	{
		width: 100%;
		border-bottom: 1px solid @gr;

		.logo
		{
			height: 80px;
			width: auto;

			@media (max-width: 700px)
			{
				height: auto;
				width: 100%;
			}
		}

	}

	.middle
	{
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 3em;

		font-size: 1.2em;

		height: 100%;

		.middle-top
		{
			font-size: 6em;

			@media (max-width: 700px)
			{
				font-size: 3em;
			}
		}

		.middle-bottom
		{

			a
			{
				all: unset;
				border-radius: 100em;
				padding: .5em 1em;
				background-color: @fg2;
				color: @bg3;
				font-size: 1.3em;

				&:not(:hover)
				{
					background-color: @fg;
				}
			}
		}
	}

</style>