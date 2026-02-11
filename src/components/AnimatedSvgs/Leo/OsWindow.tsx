export default function OsWindow({ children }: { children: React.ReactNode }) {
	return (
		<div className="relative border backdrop-blur-xl border-white/20 bg-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.03)]">
			<div className="flex gap-6 mb-13 items-center">
				{Array.from({ length: 3 }).map((_, index) => (
					// biome-ignore lint/suspicious/noArrayIndexKey: static decorative dots
					<div key={index} className="size-11 bg-white" />
				))}
			</div>
			{children}
		</div>
	);
}
