<script lang="ts">
	import { page } from '$app/state';
    import TopNav from '$lib/comps/TopNav.svelte';
</script>

<TopNav>
</TopNav>

<div class="wrapper">
	<main class="container">
		<div class="title">404</div>
		<div class="message">{page.error?.message}</div>
		<a href="/">Volver al inicio</a>
	</main>
</div>

<style lang="less">
	@import (reference) "../lib/styles/vars.less";
	
	.wrapper
	{
		background-color: @lightBlue;

		height: 100%;
		width: 100%;

		display: flex;
		justify-content: center;
	}
	
	.container
	{
		background-color: @lightBlue;

		height: 100%;
		width: 100%;

		max-width: 1300px;
		padding: .5em;

		.title
		{
			font-size: 8em;
			font-weight: bold;
		}

		.message
		{
			font-size: 1.5em;
		}
	}
</style>