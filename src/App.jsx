import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Offerings from './components/Offerings';
import CaseStudies from './components/CaseStudies';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useReveal } from './hooks/useReveal';

export default function App() {
	useReveal();

	return (
		<div className='min-h-screen overflow-x-hidden'>
			<Navbar />
			<main>
				<Hero />
				<Offerings />
				<CaseStudies />
				<Testimonials />
				<Contact />
			</main>
			<Footer />
		</div>
	);
}
