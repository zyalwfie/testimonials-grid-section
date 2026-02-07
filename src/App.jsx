import avatarDaniel from './assets/image-daniel.jpg';
import avatarJonathan from './assets/image-jonathan.jpg';
import avatarJeanette from './assets/image-jeanette.jpg';
import avatarPatrick from './assets/image-patrick.jpg';
import avatarKira from './assets/image-kira.jpg';
import pattern from './assets/bg-pattern-quotation.svg';

function App() {
	return (
		<>
			<section className='px-11 py-22 grid grid-cols-1 gap-x-10 gap-y-8 bg-neutral-grey-100 xl:grid-cols-4 xl:py-70 xl:pl-51 xl:pr-54 place-items-center xl:items-stretch'>
				<h1 className='sr-only'>Testimonials</h1>
				<article className='bg-primary-purple-500 text-primary-purple-50 p-10 flex flex-col gap-4 rounded-lg shadow-lg hover:shadow-xl shadow-neutral-grey-200 transition xl:col-span-2 relative max-w-lg xl:max-w-max'>
					<header className='flex items-center gap-4'>
						<img
							src={avatarDaniel}
							alt='Daniel Clifford'
							className='border-2 border-primary-purple-300 rounded-full'
							width={32}
							height={32}
						/>
						<div className='flex flex-col'>
							<h2 className='font-semibold'>Daniel Clifford</h2>
							<p className='text-sm text-neutral-grey-200'>
								Verified Graduate
							</p>
						</div>
					</header>
					<p className='font-semibold text-2xl tracking-12 leading-tight relative z-2'>
						I received a job offer mid-course, and the subjects I
						learned were current, if not more so, in the company I
						joined. I honestly feel I got every penny’s worth.
					</p>
					<blockqoute>
						<p className='leading-snug'>
							“ I was an EMT for many years before I joined the
							bootcamp. I’ve been looking to make a transition and
							have heard some people who had an amazing experience
							here. I signed up for the free intro course and
							found it incredibly fun! I enrolled shortly
							thereafter. The next 12 weeks was the best - and
							most grueling - time of my life. Since completing
							the course, I’ve successfully switched careers,
							working as a Software Engineer at a VR startup. ”
						</p>
					</blockqoute>
					<div className='absolute top-0 right-20 z-1 hidden xl:block'>
						<img src={pattern} alt='' aria-hidden='true' />
					</div>
				</article>
				<article className='bg-neutral-grey-500 text-neutral-grey-100 p-10 flex flex-col gap-4 rounded-lg shadow-lg hover:shadow-xl shadow-neutral-grey-200 transition max-w-lg xl:max-w-max'>
					<header className='flex items-center gap-4'>
						<img
							src={avatarJonathan}
							alt='Jonathan Walters'
							className='rounded-full'
							width={30}
							height={30}
						/>
						<div className='flex flex-col'>
							<h2 className='font-semibold'>Jonathan Walters</h2>
							<p className='text-sm text-neutral-grey-200'>
								Verified Graduate
							</p>
						</div>
					</header>
					<p className='font-semibold text-2xl tracking-12 leading-tight'>
						The team was very supportive and kept me motivated
					</p>
					<blockquote>
						<p className='leading-snug text-neutral-grey-200'>
							“ I started as a total newbie with virtually no
							coding skills. I now work as a mobile engineer for a
							big company. This was one of the best investments
							I’ve made in myself. ”
						</p>
					</blockquote>
				</article>
				<article className='bg-neutral-white text-neutral-grey-100 p-10 flex flex-col gap-4 rounded-lg shadow-lg hover:shadow-xl shadow-neutral-grey-200 transition xl:col-start-1 max-w-lg xl:max-w-max'>
					<header className='flex items-center gap-4'>
						<img
							src={avatarJeanette}
							alt='Jeanette Harmon'
							className='rounded-full'
							width={30}
							height={30}
						/>
						<div className='flex flex-col'>
							<h2 className='font-semibold text-neutral-grey-400'>
								Jeanette Harmon
							</h2>
							<p className='text-sm text-neutral-grey-400'>
								Verified Graduate
							</p>
						</div>
					</header>
					<p className='font-semibold text-2xl tracking-12 leading-tight text-neutral-grey-500'>
						An overall wonderful and rewarding experience
					</p>
					<blockquote>
						<p className='leading-snug text-neutral-grey-400'>
							“ Thank you for the wonderful experience! I now have
							a job I really enjoy, and make a good living while
							doing something I love. ”
						</p>
					</blockquote>
				</article>
				<article className='bg-neutral-dark-blue text-neutral-grey-200 p-10 flex flex-col gap-4 rounded-lg shadow-lg hover:shadow-xl shadow-neutral-grey-200 transition xl:col-span-2 max-w-lg xl:max-w-max'>
					<header className='flex items-center gap-4'>
						<img
							src={avatarPatrick}
							alt='Patrick Abrams'
							className='border-2 border-primary-purple-300 rounded-full'
							width={30}
							height={30}
						/>
						<div className='flex flex-col'>
							<h2 className='font-semibold'>Jeanette Harmon</h2>
							<p className='text-sm'>Verified Graduate</p>
						</div>
					</header>
					<p className='font-semibold text-2xl tracking-12 leading-tight'>
						Awesome teaching support from TAs who did the bootcamp
						themselves. Getting guidance from them and learning from
						their experiences was easy.
					</p>
					<blockquote>
						<p className='leading-snug'>
							“ The staff seem genuinely concerned about my
							progress which I find really refreshing. The program
							gave me the confidence necessary to be able to go
							out in the world and present myself as a capable
							junior developer. The standard is above the rest.
							You will get the personal attention you need from an
							incredible community of smart and amazing people. ”
						</p>
					</blockquote>
				</article>
				<article className='bg-neutral-white text-neutral-grey-100 p-10 flex flex-col gap-4 rounded-lg shadow-lg hover:shadow-xl shadow-neutral-grey-200 transition xl:row-start-1 xl:row-end-3 xl:col-start-4 max-w-lg xl:max-w-max'>
					<header className='flex items-center gap-4'>
						<img
							src={avatarKira}
							alt='Kira Whittle'
							className='rounded-full'
							width={30}
							height={30}
						/>
						<div className='flex flex-col'>
							<h2 className='font-semibold text-neutral-grey-400'>
								Kira Whittle
							</h2>
							<p className='text-sm text-neutral-grey-400'>
								Verified Graduate
							</p>
						</div>
					</header>
					<p className='font-semibold text-2xl tracking-12 leading-tight text-neutral-grey-500'>
						Such a life-changing experience. Highly recommended!
					</p>
					<blockquote>
						<p className='leading-snug text-neutral-grey-400'>
							“ Before joining the bootcamp, I’ve never written a
							line of code. I needed some structure from
							professionals who can help me learn programming step
							by step. I was encouraged to enroll by a former
							student of theirs who can only say wonderful things
							about the program. The entire curriculum and staff
							did not disappoint. They were very hands-on and I
							never had to wait long for assistance. The agile
							team project, in particular, was outstanding. It
							took my learning to the next level in a way that no
							tutorial could ever have. In fact, I’ve often
							referred to it during interviews as an example of my
							developent experience. It certainly helped me land a
							job as a full-stack developer after receiving
							multiple offers. 100% recommend! ”
						</p>
					</blockquote>
				</article>
			</section>
			<div
				aria-label='Atrribution'
				className='fixed min-w-max top-1/2 -translate-y-1/2 -rotate-90 -right-46 bg-neutral-dark-blue text-neutral-grey-100 z-30 pl-6 pr-14 py-4 rounded-t-xl border-t border-x border-neutral-grey-200'
			>
				Challenge by{' '}
				<a
					href='https://www.frontendmentor.io?ref=challenge'
					target='_blank'
					className='transition hover:text-primary-purple-300'
				>
					Frontend Mentor
				</a>
				. Coded by{' '}
				<a
					href='https://github.com/zyalwfie'
					target='_blank'
					className='transition hover:text-primary-purple-300'
				>
					Ziyad Alwafie
				</a>
				.
				<div className='absolute right-4 rotate-90 text-2xl border-b-2 border-neutral-grey-100 font-semibold top-1/2 -translate-1/2 text-center'>
					Z
				</div>
			</div>
		</>
	);
}

export default App;
