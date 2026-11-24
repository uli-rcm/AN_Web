<script lang="ts">
  import LinkBar from "./LinkBar.svelte";

	interface Props
	{
		slim?: boolean
		// Pie centrado y sin el enlace «Acerca de» (página de inicio)
		centered?: boolean
	}

	const { slim = false, centered = false }: Props = $props();
</script>

<footer>
	<div class={["container", { slim, centered }]}>
		<div class="first">
			<LinkBar />
			<pre>Ulimaths™, 2026</pre>
		</div>
		{#if !centered}
			<div class="last">
				<a href="/acerca-de">Acerca de</a>
			</div>
		{/if}
	</div>
</footer>

<style lang="less">

	@import (reference) "../styles/vars.less";

	footer
	{
		display: flex;
		justify-content: center;
		align-items: center;
		width: 100%;
		border-top: 1px solid @gr;

		.container
		{
			width: 100%;
			padding: @pad;

			display: flex;
			justify-content: space-between;

			.first
			{
				display: flex;
				flex-direction: column;
			}

			&.slim
			{
				.maxWidth();
			}

			&.centered
			{
				justify-content: center;

				.first
				{
					align-items: center;
					text-align: center;
				}

				.first :global(nav ul)
				{
					justify-content: center;
				}
			}
		}
	}
</style>