<template>
	<section class="blok !pb-16 wide">
		<h1 class="font-display">{{ blok.headline }}</h1>
		<div class="text prose mx-auto" v-html="text"></div>
	</section>
</template>
<style lang="scss" scoped>
	h1 {
		font-family: Itim, sans-serif;
		text-align: center;
		font-size: 2rem;
	}
</style>
<script setup>
	const props = defineProps({
		blok: {
			type: Object,
			required: true,
		}
	});

	const text = computed(() => renderRichText(props.blok.text));
</script>
