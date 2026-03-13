const cases = [
	{
		industry: 'Manufacturing',
		pill: 'Computer Vision',
		pillStyle: {
			background: 'rgba(74,31,191,0.2)',
			color: 'rgba(180,155,255,0.9)',
		},
		title: 'Manufacturing Excellence',
		challenge:
			'Manual QC at 68% accuracy causing production delays and significant revenue loss across the production line.',
		solution:
			'Deployed CV AI with real-time defect detection, automated reporting, and seamless process integration.',
		results: [
			{ metric: '94%', label: 'Detection accuracy' },
			{ metric: '79%', label: 'Defect reduction' },
			{ metric: '3×', label: 'ROI in 6 months' },
		],
	},
	{
		industry: 'Media',
		pill: 'Generative AI',
		pillStyle: {
			background: 'rgba(200,150,30,0.2)',
			color: 'rgba(220,175,80,0.9)',
		},
		title: 'AI-Powered Media Generation',
		challenge:
			'Content team needed 10× more media assets without proportional headcount or budget growth.',
		solution:
			'Built a bespoke GenAI pipeline for image, copy, and video brief generation at scale across all channels.',
		results: [
			{ metric: '480%', label: 'Output increase' },
			{ metric: '60%', label: 'Cost reduction' },
			{ metric: '2d', label: 'Brief to asset' },
		],
	},
	{
		industry: 'Legal Tech',
		pill: 'NLP & Document AI',
		pillStyle: {
			background: 'rgba(59,109,17,0.25)',
			color: 'rgba(130,200,70,0.9)',
		},
		title: 'Legal Process Scaling',
		challenge:
			'Law firm processing 1,000+ documents per week with rising error rates from entirely manual review.',
		solution:
			'AI document analysis with automated clause extraction, risk flagging, and end-to-end case tracking.',
		results: [
			{ metric: '91%', label: 'Faster review' },
			{ metric: '30%', label: 'More cases handled' },
			{ metric: '2.5×', label: 'Revenue growth' },
		],
	},
];

export default function CaseStudies() {
	return (
		<section
			id='case-studies'
			className='bg-ink py-14 md:py-20'
			style={{
				borderTop: '0.5px solid rgba(255,255,255,0.06)',
				borderBottom: '0.5px solid rgba(255,255,255,0.06)',
			}}
		>
			<div className='max-w-7xl mx-auto px-6 md:px-8'>
				{/* Header */}
				<div className='mb-8 reveal'>
					<div className='eyebrow eyebrow-gold mb-3'>
						// Success Stories
					</div>
					<h2
						className='font-display font-bold uppercase'
						style={{
							fontSize: 'clamp(26px,5vw,44px)',
							letterSpacing: '-0.025em',
							lineHeight: '0.97',
							color: '#fff',
						}}
					>
						BUSINESSES WE'VE
						<br />
						<span style={{ color: '#D4A843' }}>TRANSFORMED</span>
					</h2>
				</div>

				{/* Cards grid */}
				<div
					className='grid grid-cols-1 md:grid-cols-3'
					style={{
						border: '0.5px solid rgba(255,255,255,0.08)',
						background: 'rgba(255,255,255,0.04)',
						gap: '1px',
					}}
				>
					{cases.map((c, i) => (
						<div
							key={c.title}
							className={`reveal reveal-delay-${i + 1} group`}
							style={{
								background: '#0D0B08',
								padding: '24px',
								cursor: 'pointer',
								transition: 'background 0.2s',
								borderRight:
									i < 2
										? '0.5px solid rgba(255,255,255,0.07)'
										: 'none',
							}}
							onMouseEnter={(e) =>
								(e.currentTarget.style.background = '#161410')
							}
							onMouseLeave={(e) =>
								(e.currentTarget.style.background = '#0D0B08')
							}
						>
							<div
								className='eyebrow mb-1'
								style={{ color: 'rgba(255,255,255,0.25)' }}
							>
								{c.industry}
							</div>
							<div className='mb-4'>
								<span
									className='font-mono inline-block'
									style={{
										...c.pillStyle,
										padding: '3px 8px',
										borderRadius: '2px',
										fontSize: '9px',
										letterSpacing: '0.08em',
										textTransform: 'uppercase',
									}}
								>
									{c.pill}
								</span>
							</div>

							<h3
								className='font-display font-semibold mb-3'
								style={{
									fontSize: '18px',
									letterSpacing: '-0.02em',
									lineHeight: '1.1',
									color: '#fff',
								}}
							>
								{c.title}
							</h3>

							<div className='mb-2'>
								<div
									className='eyebrow mb-1'
									style={{ color: 'rgba(255,255,255,0.25)' }}
								>
									Challenge
								</div>
								<p
									style={{
										fontSize: '11px',
										color: 'rgba(255,255,255,0.45)',
										lineHeight: '1.65',
										fontWeight: 300,
									}}
								>
									{c.challenge}
								</p>
							</div>
							<div className='mb-4'>
								<div
									className='eyebrow mb-1'
									style={{ color: 'rgba(255,255,255,0.25)' }}
								>
									Solution
								</div>
								<p
									style={{
										fontSize: '11px',
										color: 'rgba(255,255,255,0.45)',
										lineHeight: '1.65',
										fontWeight: 300,
									}}
								>
									{c.solution}
								</p>
							</div>

							{/* Results */}
							<div
								className='grid grid-cols-3 gap-3 pt-4'
								style={{
									borderTop:
										'0.5px solid rgba(255,255,255,0.08)',
								}}
							>
								{c.results.map((r) => (
									<div key={r.label}>
										<div
											className='font-display font-bold'
											style={{
												fontSize: '20px',
												letterSpacing: '-0.02em',
												color: '#fff',
											}}
										>
											{r.metric}
										</div>
										<div
											className='eyebrow mt-1'
											style={{
												color: 'rgba(255,255,255,0.3)',
												letterSpacing: '0.06em',
											}}
										>
											{r.label}
										</div>
									</div>
								))}
							</div>

							<div
								className='font-mono inline-flex items-center gap-1.5 mt-4 group-hover:opacity-80 transition-opacity'
								style={{
									fontSize: '10px',
									color: '#C8961E',
									letterSpacing: '0.06em',
								}}
							>
								View Full Case Study →
							</div>
						</div>
					))}
				</div>

				{/* CTAs */}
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
						Start Your Transformation
					</a>
					<button
						className='font-mono uppercase hover:bg-white/10 transition-all'
						style={{
							border: '0.5px solid rgba(255,255,255,0.2)',
							color: 'rgba(255,255,255,0.6)',
							padding: '10px 20px',
							borderRadius: '3px',
							fontSize: '11px',
							letterSpacing: '0.06em',
						}}
					>
						Download Case Studies
					</button>
				</div>
			</div>
		</section>
	);
}
