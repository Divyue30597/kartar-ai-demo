import { useState } from 'react';

const whyItems = [
	'Proven track record with 50+ successful AI deployments across diverse industries',
	'Custom AI solutions tailored precisely to your business needs and strategic goals',
	'End-to-end support from concept discovery through to production deployment',
	'98% client satisfaction rate with an ongoing partnership model',
];

const nextItems = [
	'We scope your requirements within 24 hours of your submission',
	'Schedule a discovery call to deeply understand your vision and constraints',
	'Propose a customised AI solution roadmap built around your business',
];

export default function Contact() {
	const [form, setForm] = useState({
		name: '',
		email: '',
		phone: '',
		project: '',
	});
	const [sent, setSent] = useState(false);

	const handleChange = (e) =>
		setForm({ ...form, [e.target.name]: e.target.value });
	const handleSubmit = (e) => {
		e.preventDefault();
		setSent(true);
	};

	return (
		<section
			id='contact'
			className='bg-ink py-14 md:py-20'
			style={{ borderTop: '0.5px solid rgba(255,255,255,0.06)' }}
		>
			<div className='max-w-7xl mx-auto px-6 md:px-8'>
				{/* Header */}
				<div className='mb-10 reveal'>
					<div className='eyebrow eyebrow-gold mb-3'>
						// Let's Connect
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
						READY TO TRANSFORM
						<br />
						<span style={{ color: '#D4A843' }}>YOUR BUSINESS?</span>
					</h2>
				</div>

				<div className='grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start'>
					{/* Left */}
					<div className='reveal reveal-delay-1'>
						<h3
							className='font-display font-semibold mb-4'
							style={{
								fontSize: '16px',
								letterSpacing: '-0.01em',
								color: '#fff',
							}}
						>
							// Why Choose Kartar AI?
						</h3>
						<div className='flex flex-col gap-3 mb-8'>
							{whyItems.map((item, i) => (
								<div key={i} className='flex items-start gap-3'>
									<span
										className='font-mono flex-shrink-0 mt-0.5'
										style={{
											fontSize: '9px',
											color: '#C8961E',
											letterSpacing: '0.08em',
										}}
									>
										0{i + 1}
									</span>
									<span
										style={{
											fontSize: '12px',
											color: 'rgba(255,255,255,0.5)',
											lineHeight: '1.65',
											fontWeight: 300,
										}}
									>
										{item}
									</span>
								</div>
							))}
						</div>

						<h3
							className='font-display font-semibold mb-4'
							style={{
								fontSize: '16px',
								letterSpacing: '-0.01em',
								color: '#fff',
							}}
						>
							// What Happens Next?
						</h3>
						<div className='flex flex-col gap-3'>
							{nextItems.map((item, i) => (
								<div key={i} className='flex items-start gap-3'>
									<span
										className='font-mono flex-shrink-0 mt-0.5'
										style={{
											fontSize: '9px',
											color: '#4A1FBF',
											letterSpacing: '0.08em',
										}}
									>
										0{i + 1}
									</span>
									<span
										style={{
											fontSize: '12px',
											color: 'rgba(255,255,255,0.5)',
											lineHeight: '1.65',
											fontWeight: 300,
										}}
									>
										{item}
									</span>
								</div>
							))}
						</div>
					</div>

					{/* Form */}
					<div className='reveal reveal-delay-2'>
						{sent ? (
							<div
								className='flex flex-col items-center justify-center text-center py-16'
								style={{
									border: '0.5px solid rgba(255,255,255,0.1)',
									borderRadius: '4px',
									background: 'rgba(255,255,255,0.03)',
								}}
							>
								<div
									className='font-mono mb-3'
									style={{
										fontSize: '24px',
										color: '#4A1FBF',
									}}
								>
									✓
								</div>
								<h4
									className='font-display font-semibold mb-2'
									style={{
										fontSize: '20px',
										color: '#fff',
										letterSpacing: '-0.01em',
									}}
								>
									Message Sent
								</h4>
								<p
									className='font-mono'
									style={{
										fontSize: '10px',
										color: 'rgba(255,255,255,0.4)',
										letterSpacing: '0.06em',
									}}
								>
									// We'll respond within 24 hours
								</p>
							</div>
						) : (
							<form
								onSubmit={handleSubmit}
								style={{
									background: 'rgba(255,255,255,0.04)',
									border: '0.5px solid rgba(255,255,255,0.1)',
									borderRadius: '4px',
									padding: '28px',
								}}
							>
								<div className='grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4'>
									<div>
										<label
											className='eyebrow block mb-2'
											style={{
												color: 'rgba(255,255,255,0.3)',
											}}
										>
											Full Name *
										</label>
										<input
											required
											name='name'
											type='text'
											value={form.name}
											onChange={handleChange}
											placeholder='Enter your full name'
											className='form-input'
										/>
									</div>
									<div>
										<label
											className='eyebrow block mb-2'
											style={{
												color: 'rgba(255,255,255,0.3)',
											}}
										>
											Email *
										</label>
										<input
											required
											name='email'
											type='email'
											value={form.email}
											onChange={handleChange}
											placeholder='your@email.com'
											className='form-input'
										/>
									</div>
								</div>

								<div className='mb-4'>
									<label
										className='eyebrow block mb-2'
										style={{
											color: 'rgba(255,255,255,0.3)',
										}}
									>
										Phone Number
									</label>
									<input
										name='phone'
										type='tel'
										value={form.phone}
										onChange={handleChange}
										placeholder='+91 00000 00000'
										className='form-input'
									/>
								</div>

								<div className='mb-5'>
									<label
										className='eyebrow block mb-2'
										style={{
											color: 'rgba(255,255,255,0.3)',
										}}
									>
										Project Details *
									</label>
									<textarea
										required
										name='project'
										value={form.project}
										onChange={handleChange}
										rows={4}
										placeholder='Tell us about your project needs...'
										className='form-input'
										style={{ resize: 'none' }}
									/>
								</div>

								<button
									type='submit'
									className='w-full font-mono uppercase text-white hover:opacity-90 transition-opacity'
									style={{
										background: '#4A1FBF',
										padding: '12px',
										borderRadius: '3px',
										fontSize: '11px',
										letterSpacing: '0.08em',
										border: 'none',
										cursor: 'pointer',
									}}
								>
									Start Our Journey Together →
								</button>
							</form>
						)}
					</div>
				</div>
			</div>
		</section>
	);
}
