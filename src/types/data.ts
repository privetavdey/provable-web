import type { ButtonVariants } from "@/components/Button";

export type Link = {
	label: string;
	href: string;
};

export interface LinkButton extends Link {
	variant: ButtonVariants;
}

export type ContentfulImage = string;
