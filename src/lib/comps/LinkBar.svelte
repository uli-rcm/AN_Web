<script lang="ts">
	interface Props
	{

	}

	const {}: Props = $props();
</script>

<nav>
	<ul>
		<li><a href="https://linkedin.com/in/urcm" target="_blank">
			LinkedIn
		</a></li>
		<li><a href="mailto:ulises.ramirez.an@gmail.com">
			Correo
		</a></li>
		<li><a href="https://youtube.com/@ulimaths" target="_blank">
			YouTube
		</a></li>
	</ul>
</nav>

<style lang="less">
	@import (reference) "../styles/vars.less";
	
	nav
	{
		width: 100%;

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