<script lang="ts">
  import Content from "$lib/comps/Content.svelte";
  import TOC from "$lib/comps/TOC.svelte";
  import TopicNav from "$lib/comps/TopicNav.svelte";
  import TopNav from "$lib/comps/TopNav.svelte";
  import type { PageProps } from "./$types";

	const { data }: PageProps = $props();
	
</script>

<svelte:head>
	<title>Ulimaths – {data.subtopic.title}</title>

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

<TopNav>
</TopNav>

<div class="app-wrapper">
	<div class="app-container">
		<TopicNav
			tree={data.tree}
			current={data.current}
		/>

		<Content topic={data.topic} subtopic={data.subtopic}/>

		<aside>
			<TOC tableOfContents={data.subtopic.tableOfContents} />
		</aside>
	</div>
</div>

<style lang="less">
	@import (reference) "../../../../../lib/styles/vars.less";

	.app-wrapper
	{
		display: flex;
		justify-content: center;

		height: 100%;

		overflow-y: hidden;
	}

	.app-container
	{
		display: flex;
		flex-direction: column;

		gap: .5em;
		padding-inline: @pad;

		height: 100%;
		overflow-y: hidden;

		.desktop({
			flex-direction: row;
		});

		.maxWidth();
	}
</style>