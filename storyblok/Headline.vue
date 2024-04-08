<template>
	<header v-editable="blok" class="blok wide">
		<h1 v-if="blok.type==='h1'" class="font-display">{{ blok.text }}</h1>
		<h2 v-if="blok.type==='h2'" class="font-display">{{ blok.text }}</h2>
		<h3 v-if="blok.type==='h3'" class="font-display">{{ blok.text }}</h3>
		<h4 v-if="blok.type==='h4'" class="font-display">{{ blok.text }}</h4>
		<h5 v-if="blok.type==='h5'" class="font-display">{{ blok.text }}</h5>
		<h6 v-if="blok.type==='h6'" class="font-display">{{ blok.text }}</h6>
	</header>
</template>

<style lang="scss" scoped>
	h1,h2,h3,h4,h5,h6 {
		text-align: center;
		margin-top: 1rem;
	}
	h1 {
		font-size: 2rem;
	}
	h2 {
		font-size: 2rem;
		font-style: italic;
	}
	h3 {
		font-size: 1.5rem;
	}
</style>

<script setup>
defineProps({
	blok: {
		type: String,
		required: true,
	},
})
</script>
