<template>
	<section class="blok !pb-16 wide">
		<h1 class="font-display text-center text-5xl">{{ blok.headline }}</h1>
		<div class="text prose mx-auto" v-html="text"></div>
	</section>
</template>
<script setup>
	const props = defineProps({
		blok: {
			type: Object,
			required: true,
		}
	});

	const text = computed(() => renderRichText(props.blok.text));
</script>
