<script lang="ts">
  import Content from "$lib/comps/Content.svelte";
  import TOC from "$lib/comps/TOC.svelte";
  import TopicNav from "$lib/comps/TopicNav.svelte";
  import TopNav from "$lib/comps/TopNav.svelte";
  import type { PageProps } from "./$types";

	const { data }: PageProps = $props();

	const url = $derived(`https://ulimaths.com/cursos/${data.current.join("/")}/`);
	const description = $derived(data.subtopic.description || `${data.course.title}: ${data.subtopic.title}`);
	
</script>

<svelte:head>
	<title>Ulimaths – {data.subtopic.title}</title>

	<meta name="description" content={description}>

	<link rel="canonical" href={url}>

	<meta property="og:type" content="article">
	<meta property="og:title" content="{data.subtopic.title} – Ulimaths">
	<meta property="og:description" content={description}>
	<meta property="og:url" content={url}>
	<meta property="og:image" content="https://ulimaths.com/brand/logo.png">
	<meta property="og:image:width" content="1200">
	<meta property="og:image:height" content="630">
	<meta property="og:site_name" content="Ulimaths">

	<meta name="twitter:card" content="summary_large_image">
	<meta name="twitter:title" content="{data.subtopic.title} – Ulimaths">
	<meta name="twitter:description" content={description}>
	<meta name="twitter:image" content="https://ulimaths.com/brand/logo.png">
</svelte:head>

<TopNav>
</TopNav>

<div class="app-wrapper">
	<div class="app-container">
		<TopicNav
			tree={data.tree}
			current={data.current}
			unit={data.course.unit}
		/>

		<Content topic={data.topic} subtopic={data.subtopic} unit={data.course.unit}/>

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