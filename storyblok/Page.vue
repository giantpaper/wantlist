<template>
	<section v-editable="blok" class="page py-4 blok flex flex-col md:grid md:grid-cols-2 xl:grid-cols-3 gap-4">
		<StoryblokComponent
			v-for="b in blok.body"
			:blok="b"
			:key="b._uid"
		/>
	</section>
</template>

<script setup>
const props = defineProps({
	blok: {
		type: Object,
		required: true,
	}
})
</script>
