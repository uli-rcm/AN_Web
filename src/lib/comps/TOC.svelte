<script lang="ts">
  import type {
  	Heading1,
  	Heading2,
  	Heading3,
  	Heading4,
  	Heading5,
  	Heading6,
  	TableOfContents
  } from "$lib/types/course";

	interface Props
	{
		tableOfContents: TableOfContents
	}

	const { tableOfContents }: Props = $props();
</script>

{#snippet Head6(h6: Heading6)}
	<a class="reset" href="#{h6.slug}">{@html h6.html}</a>
{/snippet}

{#snippet Head5(h5: Heading5)}
	<a class="reset" href="#{h5.slug}">{@html h5.html}</a>
	<ol>
		{#each h5.subheadings as h6}
			<li>{@render Head6(h6)}</li>
		{/each}
	</ol>
{/snippet}

{#snippet Head4(h4: Heading4)}
	<a class="reset" href="#{h4.slug}">{@html h4.html}</a>
	<ol>
		{#each h4.subheadings as h5}
			<li>{@render Head5(h5)}</li>
		{/each}
	</ol>
{/snippet}

{#snippet Head3(h3: Heading3)}
	<a class="reset" href="#{h3.slug}">{@html h3.html}</a>
	<ol>
		{#each h3.subheadings as h4}
			<li>{@render Head4(h4)}</li>
		{/each}
	</ol>
{/snippet}

{#snippet Head2(h2: Heading2)}
	<a class="reset" href="#{h2.slug}">{@html h2.html}</a>
	<ol>
		{#each h2.subheadings as h3}
			<li>{@render Head3(h3)}</li>
		{/each}
	</ol>
{/snippet}

{#snippet Head1(h1: Heading1)}
	<a class="reset" href="#{h1.slug}">{@html h1.html}</a>
	<ol>
		{#each h1.subheadings as h2}
			<li>{@render Head2(h2)}</li>
		{/each}
	</ol>
{/snippet}

<div class="wrapper">
	<div class="container">
		<div class="title">Contenidos</div>

		<ol>
			{#each tableOfContents.headings as h}
				<li>
					{#if h.level == 1}
						{@render Head1(h)}
					{:else if h.level == 2}
						{@render Head2(h)}
					{:else if h.level == 3}
						{@render Head3(h)}
					{:else if h.level == 4}
						{@render Head4(h)}
					{:else if h.level == 5}
						{@render Head5(h)}
					{:else}
						{@render Head6(h)}
					{/if}
				</li>
			{/each}
		</ol>
	</div>
</div>

<style lang="less">
	@import (reference) "../styles/vars.less";

	.wrapper
	{
		padding-block: .5em;
		padding-inline: .125em;

		@media (max-width: 1200px)
		{
			display: none;
		}
	}

	.container
	{
		.card();
		height: min-content;
		width: 24ch;

		display: flex;
		flex-direction: column;
		gap: .5em;
	}

	.title
	{
		font-weight: bold;
	}

	ol, li
	{
		margin: 0;
		padding: 0;
	}

	li
	{
		list-style-position: inside;
		padding-left: .5em;
		padding-bottom: .25em;
		
		&:not(:hover)
		{
			color: @fg3;
		}
	}
</style>