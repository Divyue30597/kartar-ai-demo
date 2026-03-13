import { useState } from 'react';

const testimonials = [
	{
		quote: 'What sets Kartar AI apart is their commitment to understanding our business goals, not just implementing technology. They developed a system that reduced our customer service response time by 80% while maintaining the personal touch our clients expect.',
		name: 'Priya Sharma',
		role: 'Operations Manager',
		company: 'RetailTech Solutions',
		initials: 'PS',
	},
	{
		quote: "The AI roadmap Kartar provided was unlike anything we'd seen. They didn't just sell us software — they became genuine partners in our transformation. ROI was visible within the first quarter.",
		name: 'Marcus Chen',
		role: 'CTO',
		company: 'FinEdge Capital',
		initials: 'MC',
	},
	{
		quote: 'Incredible technical depth paired with strategic thinking. The document AI system handles thousands of contracts weekly with precision that would take our team weeks to manually review.',
		name: 'Aisha Patel',
		role: 'Head of Legal Ops',
		company: 'Lawbridge Partners',
		initials: 'AP',
	},
];

const stats = [
	{ value: '100+', label: 'Happy Clients' },
	{ value: '4.9', label: 'Avg Rating' },
	{ value: '98%', label: 'Success Rate' },
	{ value: '24/7', label: 'Support' },
];

export default function Testimonials() {
	const [active, setActive] = useState(0);
	const t = testimonials[active];

	return (
		<section
			id='testimonials'
			className='py-14 md:py-20'
			style={{ background: '#F5F3EC' }}
		>
			<div className='max-w-7xl mx-auto px-6 md:px-8'>
				{/* Header */}
				<div className='text-center mb-10 reveal'>
					<div className='eyebrow eyebrow-violet mb-3 flex items-center justify-center gap-2'>
						<span>// Client Success</span>
					</div>
					<h2
						className='font-display font-bold uppercase text-ink'
						style={{
							fontSize: 'clamp(24px,4vw,40px)',
							letterSpacing: '-0.025em',
							lineHeight: '0.97',
						}}
					>
						TRUSTED BY{' '}
						<span style={{ color: '#4A1FBF' }}>INDUSTRY</span>
						<br />
						LEADERS
					</h2>
				</div>

				{/* Testimonial card */}
				<div className='max-w-2xl mx-auto reveal reveal-delay-1'>
					<div
						style={{
							background: '#FAF9F6',
							border: '0.5px solid rgba(13,11,8,0.1)',
							borderRadius: '4px',
							padding: '36px',
							position: 'relative',
						}}
					>
						{/* Quote mark */}
						<div
							className='font-display font-bold absolute'
							style={{
								top: '14px',
								right: '22px',
								fontSize: '80px',
								color: 'rgba(74,31,191,0.07)',
								lineHeight: 1,
							}}
						>
							"
						</div>

						{/* Stars */}
						<div className='flex gap-1 mb-4'>
							{[...Array(5)].map((_, i) => (
								<span
									key={i}
									style={{
										color: '#C8961E',
										fontSize: '13px',
									}}
								>
									★
								</span>
							))}
						</div>

						<p
							className='text-ink-soft mb-6 italic'
							style={{
								fontSize: '14px',
								lineHeight: '1.8',
								fontWeight: 300,
							}}
						>
							"{t.quote}"
						</p>

						<div className='flex items-center gap-3'>
							<div
								className='font-display font-bold flex items-center justify-center flex-shrink-0'
								style={{
									width: '36px',
									height: '36px',
									borderRadius: '50%',
									background: '#4A1FBF',
									color: '#fff',
									fontSize: '13px',
								}}
							>
								{t.initials}
							</div>
							<div>
								<div
									className='font-display font-semibold text-ink'
									style={{
										fontSize: '15px',
										letterSpacing: '-0.01em',
									}}
								>
									{t.name}
								</div>
								<div
									className='eyebrow mt-1'
									style={{ color: '#7A7570' }}
								>
									// {t.role} · {t.company}
								</div>
							</div>
						</div>
					</div>

					{/* Dots */}
					<div className='flex justify-center gap-2 mt-5'>
						{testimonials.map((_, i) => (
							<button
								key={i}
								onClick={() => setActive(i)}
								style={{
									height: '6px',
									width: i === active ? '22px' : '6px',
									borderRadius: '3px',
									background:
										i === active
											? '#4A1FBF'
											: 'rgba(13,11,8,0.15)',
									border: 'none',
									cursor: 'pointer',
									transition: 'all 0.3s ease',
									padding: 0,
								}}
								aria-label={`Testimonial ${i + 1}`}
							/>
						))}
					</div>
				</div>

				{/* Stats */}
				<div
					className='grid grid-cols-2 md:grid-cols-4 mt-12 reveal reveal-delay-2'
					style={{ borderTop: '0.5px solid rgba(13,11,8,0.1)' }}
				>
					{stats.map((s, i) => (
						<div
							key={s.label}
							className='py-6 text-center group'
							style={{
								borderRight:
									i < 3
										? '0.5px solid rgba(13,11,8,0.1)'
										: 'none',
							}}
						>
							<div
								className='font-display font-bold group-hover:text-gold transition-colors'
								style={{
									fontSize: '28px',
									letterSpacing: '-0.03em',
									color: '#4A1FBF',
								}}
							>
								{s.value}
							</div>
							<div className='eyebrow mt-1.5'>{s.label}</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
