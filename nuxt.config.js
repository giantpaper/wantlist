// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
	ssr: true,
	app: {
		head: {
			htmlAttrs: {
				lang: 'en'
			},
			link: [
				{ rel: 'icon', type: 'x-icon', href: '~/favicon.svg' },
			],
		},
	},
	buildModules: [
		'@nuxtjs/svg-sprite',
	],
	svgSprite: {
		// manipulate module options
	},
	modules: [
		'@nuxt/image',
		['@storyblok/nuxt', { accessToken: '8Jrs5dJ0nBqwrAgzCOSrcAtt' }],
		['@nuxtjs/google-fonts', {
			preconnect: true,
			useStylesheet: true,
			families: {
				'Concert One': true,
			},
			display: 'swap',
			download: true,
		}],
	],
	postcss: {
		plugins: {
			tailwindcss: {},
		},
	},
	css: [
		'~/assets/css/main.scss',
	],
	image: {
		storyblok: {
			baseURL: 'https://a.storyblok.com'
		}
	},
})
