<script lang="ts">
  import { browser } from "$app/environment";
  import type { TopicTree } from "$lib/types/course";

	interface Props
	{
		current: [course: string, topic: string, subtopic: string]
		tree: TopicTree
		unit?: string
	}

	const { tree, current, unit = "" }: Props = $props();

	// svelte-ignore state_referenced_locally
	const topics = $state(tree.map(([topic, subtopics]) => {
		return {
			topic,
			subtopics,
			open: topic.id == current[1]
		}
	}));

	let mobile = $state(false);
	let visible = $state(false);

	if (browser)
	{
		const mobileMedia = matchMedia("(max-width: 700px)");
		mobile = mobileMedia.matches;
		
		mobileMedia.onchange = e => mobile = e.matches;
	}

	function toggle(thisTopic: string)
	{
		return () => {
			const topic = topics.find(({topic}) => topic.id == thisTopic);

			if (topic)
				topic.open = !topic.open;
		}
	}

	function openMenu()
	{
		visible = true;
	}

	function closeMenu()
	{
		visible = false;
	}

	function onAClick()
	{
		closeMenu();
		document.querySelector("#article-content")
		?.scrollTo(0, 0);
	}
</script>

{#if !mobile || visible}
	<nav class="wrapper">
		<div class="container">
			{#if mobile}
				<button class="menu-btn" onclick={closeMenu}>×</button>
			{/if}

			{#each topics as { topic, subtopics, open }}
				{@const isCurrent = current[1] == topic.id}
				<div class="topic-wrapper">
					<div class="topic-container">
						<button
							class={["topic reset title", { isCurrent }]}
							onclick={toggle(topic.id)}
						>
							<span class="topic-title">{unit ? `${unit} ${topic.title}` : topic.title}</span>
							<span class="topic-toggle">
								{open ? "–" : "+"}
							</span>
						</button>

						{#if open}
							<ol class="subtopics">
								{#each subtopics as subtopic}
									{@const isCurrent = 
										current[1] == topic.id &&
										current[2] == subtopic.id
									}
									<li
										class={["subtopic", { isCurrent }]}
									>
										<a
											class="reset"
											onclick={onAClick}
											href="/cursos/{current[0]}/{topic.id}/{subtopic.id}/"
										>{subtopic.number}. {subtopic.title}</a>
									</li>
								{/each}
							</ol>
						{/if}
					</div>
				</div>
			{/each}
		</div>
	</nav>
{:else}
	<div class="btn-box">
		<button class="menu-btn" onclick={openMenu}>☰</button>
	</div>
{/if}

<style lang="less">
	@import (reference) "../styles/vars.less";

	.wrapper
	{
		display: flex;
		flex-direction: column;

		height: 100%;
		width: 54ch;

		@media (max-width: 700px)
		{
			.shadow();

			width: auto;

			position: absolute;
			inset: 0;
			background-color: @lightBlue;
			padding-inline: 1.5em;

			z-index: 9999;
		}
	}

	.menu-btn
	{
		all: unset;

		font-size: 3em;

		cursor: pointer;
	}

	.btn-box
	{
		padding-inline: .25em;
		
		.menu-btn
		{
			font-size: 2em;
		}
	}

	.container
	{
		.hideScrollbar();
		
		display: flex;
		flex-direction: column;
		gap: .5em;

		padding-block: .5em;

		width: 100%;

		overflow-y: scroll;
	}

	.topic-wrapper
	{
		padding-inline: .125em;
	}

	.topic-container
	{
		display: flex;
		flex-direction: column;
		
		border-bottom: 2px solid @bg3;
	}

	.topic
	{
		width: 100%;
		padding-block: .5em;

		display: flex;
		justify-content: space-between;

		cursor: pointer;

		&.isCurrent
		{
			color: @darkBlue;
			border-color: @darkBlue;
		}
	}

	.subtopics
	{
		all: unset;

		display: flex;
		flex-direction: column;

		padding-block: .5em;

		.subtopic
		{
			all: unset;
			display: flex;

			a
			{
				padding-block: .5em;
				width: 100%;

				&:not(:hover)
				{
					color: @fg3;
				}
			}

			&.isCurrent a
			{
				color: @darkBlue;
			}
		}
	}

</style>