import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealElements = gsap.utils.toArray('.reveal');
const progressBar = document.querySelector('.scroll-progress');

if (reducedMotion) {
	gsap.set(revealElements, { clearProps: 'all' });
} else {
	const homeHero = document.querySelector('.home-hero');

	if (homeHero) {
		gsap.timeline({ defaults: { ease: 'power3.out' } })
			.from('.home-hero__eyebrow', { y: 18, autoAlpha: 0, duration: 0.65 })
			.from('.home-hero__title', { y: 30, autoAlpha: 0, duration: 0.9 }, '-=0.35')
			.from('.home-hero__description, .home-hero__content > .button', { y: 18, autoAlpha: 0, duration: 0.65, stagger: 0.12 }, '-=0.45')
			.from('.home-hero__note', { autoAlpha: 0, duration: 0.6 }, '-=0.2');
	} else {
		gsap.from('.page-hero__copy > *', {
			y: 24,
			autoAlpha: 0,
			duration: 0.8,
			stagger: 0.12,
			ease: 'power2.out',
		});
	}

	gsap.utils.toArray('.reveal').forEach((element) => {
		gsap.fromTo(
			element,
			{ y: 24, autoAlpha: 0 },
			{
				y: 0,
				autoAlpha: 1,
				duration: 0.75,
				ease: 'power2.out',
				scrollTrigger: {
					trigger: element,
					start: 'top 88%',
					once: true,
				},
			},
		);
	});

	if (progressBar) {
		gsap.to(progressBar, {
			scaleX: 1,
			ease: 'none',
			scrollTrigger: { scrub: 0.25, start: 'top top', end: 'bottom bottom' },
		});
	}
}
