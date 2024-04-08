import { gsap } from "gsap"
import ScrollTrigger from "gsap/ScrollTrigger"

export default defineNuxtPlugin(nuxtApp => {
	nuxtApp.hook('app:mounted', () => {

		if (window.matchMedia('(prefers-reduced-motion)').matches !== true) {
			// ScrollTrigger ditties
			gsap.registerPlugin(ScrollTrigger)

			const interval = setInterval(() => {
				if ( document.querySelectorAll('section.item').length > 0 ) {

					gsap.utils.toArray('section.item').forEach(section => {
						gsap
							.to(section, {
								scrollTrigger: {
									trigger: section,
									scrub: true,
									start: 'top 90%',
									end: 'top 60%',
									invalidateOnRefresh: true,
								},
								ease: 'none',
								immediateRender: false,
								opacity: 1.0,
								scale: 1,
							});
					});

					clearInterval(interval)
				}
			}, 100)
		}

	})
})
