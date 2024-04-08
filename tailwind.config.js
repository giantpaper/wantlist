module.exports = {
	content: [
		'storyblok/**/*.{vue,js}',
		'components/**/*.{vue,js}',
		'partials/**/*.{vue,js}',
		'pages/**/*.vue',
	],
	theme: {
		fontFamily: {
			display: `"Concert One",sans-serif`,
		},
	},
	plugins: [
		require('@tailwindcss/typography'),
	]
}
