<script setup>
import Header from '../partials/Header.vue'
import Footer from '../partials/Footer.vue'
const story = await useAsyncStoryblok('home', { version: 'draft' })
</script>

<template>
	<div id="app">
		<Header />
		<StoryblokComponent v-if="story" :blok="story.content" />
		<Footer />
	</div>
</template>
