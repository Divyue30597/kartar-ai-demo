import { useEffect, useRef } from 'react';

const stats = [
	{ value: '50+', label: 'Happy Clients' },
	{ value: '25+', label: 'AI Solutions Shipped' },
	{ value: '3+', label: 'Core Integrations' },
	{ value: '99%', label: 'Client Satisfaction' },
];

const metaRight = [
	{ key: 'Strategy', val: 'Adarshan — AI Roadmap' },
	{ key: 'Analytics', val: 'Adhyayan — Intelligence' },
	{ key: 'Enterprise', val: 'Ashray — Full-Stack AI' },
	{ key: 'Clients', val: '50+ worldwide' },
	{ key: 'Founded', val: 'Ahmedabad, India' },
	{ key: 'Support', val: '24/7 always-on' },
];

const techTags = [
	{ label: 'LLM Integration', accent: true },
	{ label: 'RAG Pipelines', accent: true },
	{ label: 'Fine-tuning', accent: true },
	{ label: 'OpenAI' },
	{ label: 'Anthropic' },
	{ label: 'LangChain' },
	{ label: 'Pinecone' },
	{ label: 'HuggingFace' },
	{ label: 'AWS · GCP' },
];

export default function Hero() {
	const heroRef = useRef(null);

	useEffect(() => {
		const els = heroRef.current?.querySelectorAll('[data-hero]');
		els?.forEach((el, i) => {
			el.style.opacity = '0';
			el.style.transform = 'translateY(18px)';
			setTimeout(
				() => {
					el.style.transition =
						'opacity 0.7s ease, transform 0.7s ease';
					el.style.opacity = '1';
					el.style.transform = 'translateY(0)';
				},
				100 + i * 100,
			);
		});
	}, []);

	return (
		<>
			{/* Hero */}
			<section
				ref={heroRef}
				className='relative overflow-x-hidden pt-14 border-b'
				style={{ borderColor: 'rgba(13,11,8,0.12)' }}
			>
				{/* Animated grid background */}
				<div className='hero-animated-bg' aria-hidden='true' />

				{/* Main content */}
				<div className='relative z-10 max-w-7xl mx-auto px-6 md:px-8 py-12 md:py-16'>
					<div className='flex flex-col lg:flex-row lg:justify-between lg:items-start gap-10'>
						{/* Left */}
						<div className='max-w-2xl'>
							<div
								data-hero
								className='flex items-center gap-2 mb-5'
							>
								<span className='eyebrow'>
									// Generative AI Solutions
								</span>
								<span className='eyebrow opacity-40'>—</span>
								<span className='eyebrow'>Rev 1.0</span>
							</div>

							<h1
								data-hero
								className='font-display font-bold uppercase text-ink mb-5'
								style={{
									fontSize: 'clamp(32px,9vw,80px)',
									letterSpacing: '-0.03em',
									lineHeight: '0.92',
								}}
							>
								TRANSFORM
								<br />
								WITH{' '}
								<span style={{ color: '#4A1FBF' }}>AI</span>
								<br />
								MAGIC
							</h1>

							<p
								data-hero
								className='font-mono text-ink-mist mb-8 leading-relaxed'
								style={{
									fontSize: '11px',
									borderLeft: '2px solid #4A1FBF',
									paddingLeft: '14px',
									maxWidth: '480px',
									lineHeight: '1.9',
									fontWeight: 300,
								}}
							>
								// Custom Generative AI solutions that
								revolutionise your business
								<br />
								// From strategy and data to full-stack AI
								deployment at scale
							</p>

							<div
								data-hero
								className='flex flex-wrap gap-3 mb-12'
							>
								<a
									href='#contact'
									className='font-mono uppercase text-white flex items-center gap-2 hover:opacity-90 transition-opacity'
									style={{
										background: '#4A1FBF',
										padding: '10px 20px',
										borderRadius: '3px',
										fontSize: '11px',
										letterSpacing: '0.06em',
									}}
								>
									Start Your AI Journey →
								</a>
								<a
									href='#case-studies'
									className='font-mono uppercase text-ink flex items-center gap-2 hover:bg-ink hover:text-cream transition-all'
									style={{
										border: '0.5px solid rgba(13,11,8,0.35)',
										padding: '10px 20px',
										borderRadius: '3px',
										fontSize: '11px',
										letterSpacing: '0.06em',
									}}
								>
									▶ View Case Studies
								</a>
							</div>
						</div>

						{/* Right meta block */}
						<div
							data-hero
							className='hidden lg:flex flex-col gap-2 pt-2 min-w-[220px]'
						>
							{metaRight.map((m, i) => (
								<div key={m.key}>
									{i === 3 && (
										<div
											className='my-3 ml-14'
											style={{
												height: '1px',
												background: 'rgba(13,11,8,0.1)',
											}}
										/>
									)}
									<div className='flex gap-4 items-baseline'>
										<span
											className='font-mono text-ink-mist uppercase'
											style={{
												fontSize: '9px',
												letterSpacing: '0.12em',
												minWidth: '64px',
											}}
										>
											{m.key}
										</span>
										<span
											className='font-mono text-ink'
											style={{
												fontSize: '10px',
												fontWeight: 500,
											}}
										>
											{m.val}
										</span>
									</div>
								</div>
							))}
						</div>
					</div>
				</div>

				{/* Stats bar — full-width stripe, content capped at max-w-7xl */}
				<div
					data-hero
					style={{
						borderTop: '0.5px solid rgba(13,11,8,0.12)',
						background: '#F5F3EC',
					}}
				>
					<div
						data-hero
						className='grid grid-cols-2 md:grid-cols-4 max-w-7xl mx-auto'
					>
						{stats.map((s, i) => (
							<div
								key={s.label}
								className='px-6 md:px-8 py-5 group'
								style={{
									borderRight:
										i < 3
											? '0.5px solid rgba(13,11,8,0.12)'
											: 'none',
									borderBottom:
										i < 2
											? '0.5px solid rgba(13,11,8,0.08)'
											: 'none',
								}}
							>
								<div
									className='font-display font-bold text-violet group-hover:text-gold transition-colors'
									style={{
										fontSize: '36px',
										letterSpacing: '-0.03em',
										lineHeight: 1,
									}}
								>
									{s.value}
								</div>
								<div className='eyebrow mt-1.5'>{s.label}</div>
							</div>
						))}
					</div>
				</div>

				{/* Tech tags strip — full-width stripe, content capped at max-w-7xl */}
				<div
					data-hero
					className='bg-ink'
					style={{
						borderBottom: '0.5px solid rgba(255,255,255,0.06)',
					}}
				>
					<div
						data-hero
						className='max-w-7xl mx-auto px-6 md:px-8 py-3 flex flex-wrap items-center gap-2'
					>
						<span
							className='eyebrow mr-2'
							style={{ color: 'rgba(255,255,255,0.25)' }}
						>
							// Core AI Stack
						</span>
						{techTags.map((t, i) => (
							<span key={t.label}>
								{i === 3 && (
									<span
										className='font-mono mx-2'
										style={{
											fontSize: '10px',
											color: 'rgba(255,255,255,0.15)',
										}}
									>
										|
									</span>
								)}
								{i === 3 && (
									<span
										className='eyebrow mr-2'
										style={{
											color: 'rgba(255,255,255,0.25)',
										}}
									>
										// Platforms
									</span>
								)}
								<span
									className={`tech-tag ${t.accent ? 'tech-tag-violet' : ''}`}
								>
									{t.label}
								</span>
							</span>
						))}
					</div>
				</div>
			</section>
		</>
	);
}
