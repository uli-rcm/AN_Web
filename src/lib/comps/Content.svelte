<script lang="ts">
  import type {
  	Subtopic,
    Topic,
  } from "$lib/types/course";

	interface Props
	{
		topic: Topic
		subtopic: Subtopic
	}

	const { topic, subtopic }: Props = $props();
</script>

<main id="article-content" class="content-wrapper">
	<div class="content-container">
		<code>Tema {topic.title}</code>

		<h1>{subtopic.title}</h1>

		{@html subtopic.content}
	</div>
</main>

<style lang="less">
	@import (reference) "../styles/vars.less";

	.content-wrapper
	{
		.hideScrollbar();

		padding-block: .5em 2.5em;
		
		width: 100%;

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
	}

	.topic
	{

	}

</style>