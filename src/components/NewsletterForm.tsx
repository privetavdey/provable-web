import Button from "./Button";
import TextInput from "./TextInput";

interface NewsletterFormProps {
	heading: string;
	blurb: string;
}

export default function NewsletterForm({
	heading: _heading,
	blurb: _blurb,
}: NewsletterFormProps) {
	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		console.log("Submitted");
	};

	return (
		<form className="flex gap-8 lg:w-auto w-full" onSubmit={handleSubmit}>
			<TextInput placeholder="My@Email.com" className="w-full md:w-320" />
			<Button hideIcon label="Subscribe" type="submit" />
		</form>
	);
}
