import cx from "classix";

interface TextInputProps {
	placeholder: string;
	className?: string;
}
export default function TextInput({
	placeholder,
	className,
	...rest
}: TextInputProps) {
	return (
		<label className={cx("block", className)}>
			<input
				className="bg-[#1E1717]/4 border border-[#1E1717]/8 text-12-mono placeholder:text-12-mono placeholder:uppercase placeholder:font-mono w-full font-mono placeholder:opacity-50 uppercase rounded-full px-16 py-17"
				placeholder={placeholder}
				type="text"
				{...rest}
			/>
		</label>
	);
}
