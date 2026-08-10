<script lang="ts">
  import LinkBar from "./LinkBar.svelte";

	interface Props
	{
		slim?: boolean
	}

	const { slim = false }: Props = $props();
</script>

<footer>
	<div class={["container", { slim }]}>
		<div class="first">
			<LinkBar />
			<pre>Ulimaths™, 2026</pre>
		</div>
		<div class="last">
			<a href="/acerca-de">Acerca de</a>
		</div>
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
		}
	}
</style>