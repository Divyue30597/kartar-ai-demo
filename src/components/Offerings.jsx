const offerings = [
	{
		num: '01',
		tag: '// Strategy · AI Roadmap',
		name: 'Adarshan',
		desc: 'Navigate your AI journey with absolute clarity. From discovery to deployment, we map the most efficient path to AI adoption — scoped precisely to your industry, team size, and business goals.',
		features: [
			'AI Readiness Assessment',
			'Use Case Discovery',
			'ROI Modelling',
			'Phased Implementation Plan',
		],
		accent: '#4A1FBF',
		numColor: 'rgba(74,31,191,0.15)',
	},
	{
		num: '02',
		tag: '// Analytics · Intelligence',
		name: 'Adhyayan',
		desc: 'Unlock the intelligence hidden in your data. We build custom analytics pipelines and predictive models that transform raw data into competitive advantage — delivering insight at the speed of decision.',
		features: [
			'Predictive Analytics',
			'Custom Dashboards',
			'LLM Integration',
			'Data Pipeline Build',
		],
		accent: '#C8961E',
		numColor: 'rgba(200,150,30,0.2)',
	},
	{
		num: '03',
		tag: '// Enterprise · Full-Stack AI',
		name: 'Ashray',
		desc: 'End-to-end Generative AI implementation. We design, build, and deploy production-grade AI systems with robust infrastructure and 24/7 support — from prototype through to scale.',
		features: [
			'GenAI Development',
			'API & Integration',
			'Infrastructure Setup',
			'24/7 Ongoing Support',
		],
		accent: '#3B6D11',
		numColor: 'rgba(59,109,17,0.15)',
	},
];

export default function Offerings() {
	return (
		<section
			id='offerings'
			className='max-w-7xl mx-auto px-6 md:px-8 py-14 md:py-20'
		>
			{/* Header */}
			<div className='flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-4'>
				<div className='reveal'>
					<div className='eyebrow eyebrow-violet mb-3'>
						// Our Solutions
					</div>
					<h2
						className='font-display font-bold uppercase text-ink'
						style={{
							fontSize: 'clamp(26px,5vw,44px)',
							letterSpacing: '-0.025em',
							lineHeight: '0.97',
						}}
					>
						TRANSFORMATIVE
						<br />
						<span style={{ color: '#4A1FBF' }}>AI OFFERINGS</span>
					</h2>
				</div>
				<p
					className='font-mono text-ink-mist max-w-xs reveal reveal-delay-1'
					style={{
						fontSize: '10px',
						lineHeight: '1.8',
						fontWeight: 300,
					}}
				>
					// Comprehensive solutions designed to revolutionise your
					business through cutting-edge AI and strategic innovation.
				</p>
			</div>

			{/* Offering rows */}
			<div style={{ borderTop: '0.5px solid rgba(13,11,8,0.12)' }}>
				{offerings.map((o, i) => (
					<div
						key={o.num}
						className={`offering-row offering-grid reveal reveal-delay-${i + 1}`}
						style={{
							borderBottom: '0.5px solid rgba(13,11,8,0.12)',
						}}
					>
						{/* Number */}
						<div
							className='offering-grid-num font-display font-bold'
							style={{
								fontSize: '36px',
								letterSpacing: '-0.04em',
								color: o.numColor,
								lineHeight: 1,
							}}
						>
							{o.num}
						</div>

						{/* Body */}
						<div>
							<div
								className='eyebrow mb-2'
								style={{ color: '#7A7570' }}
							>
								{o.tag}
							</div>
							<div
								className='font-display font-semibold text-ink mb-3'
								style={{
									fontSize: '22px',
									letterSpacing: '-0.02em',
									lineHeight: 1,
								}}
							>
								{o.name}
							</div>
							<p
								className='text-ink-mist'
								style={{
									fontSize: '12px',
									lineHeight: '1.75',
									fontWeight: 300,
									maxWidth: '480px',
								}}
							>
								{o.desc}
							</p>
						</div>

						{/* Features */}
						<div className='offering-grid-features flex flex-col gap-2 pt-1'>
							{o.features.map((f) => (
								<div
									key={f}
									className='flex items-center gap-2'
								>
									<div
										className='flex-shrink-0'
										style={{
											width: '4px',
											height: '4px',
											borderRadius: '50%',
											background: o.accent,
										}}
									/>
									<span
										className='font-mono text-ink-soft'
										style={{ fontSize: '10px' }}
									>
										{f}
									</span>
								</div>
							))}
							<a
								href='#contact'
								className='font-mono uppercase mt-3 inline-flex items-center gap-1.5 transition-colors hover:opacity-80'
								style={{
									fontSize: '9px',
									letterSpacing: '0.12em',
									color: o.accent,
								}}
							>
								Learn More →
							</a>
						</div>
					</div>
				))}
			</div>

			{/* Bottom CTAs */}
			<div className='flex flex-wrap gap-3 mt-10 reveal reveal-delay-3'>
				<a
					href='#contact'
					className='font-mono uppercase text-white hover:opacity-90 transition-opacity'
					style={{
						background: '#4A1FBF',
						padding: '10px 20px',
						borderRadius: '3px',
						fontSize: '11px',
						letterSpacing: '0.06em',
					}}
				>
					Explore All Solutions
				</a>
				<a
					href='#contact'
					className='font-mono uppercase text-ink hover:bg-ink hover:text-cream transition-all'
					style={{
						border: '0.5px solid rgba(13,11,8,0.35)',
						padding: '10px 20px',
						borderRadius: '3px',
						fontSize: '11px',
						letterSpacing: '0.06em',
					}}
				>
					Schedule Consultation
				</a>
			</div>
		</section>
	);
}
