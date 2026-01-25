export default function (plop) {
	plop.setGenerator("create", {
		description: "Create a new slice or component",
		prompts: [
			{
				type: "list",
				message: "Create a…",
				name: "type",
				choices: ["Component", "Slice"],
			},
			{
				type: "input",
				name: "name",
				message: "Name?",
			},
		],
		actions: (data) => {
			const { type, name } = data;

			const actions = [];

			if (type === "Slice") {
				// Add file to frontend
				actions.push({
					type: "add",
					// Pass to Handlebars file
					data: {
						name,
					},
					path: "./src/components/slices/{{pascalCase name}}.tsx",
					templateFile: "./config/plop-templates/slice.hbs",
				});

				// Add to content page slices list
				actions.push({
					type: "append",
					pattern: /export const sections = \{/gi,
					data: {
						name,
					},
					path: "./src/lib/slices.ts",
					template: "{{camelCase name}}: {{ pascalCase name }},",
				});

				// import slices into index
				actions.push({
					type: "append",
					pattern: /\/\/ append/,
					data: {
						name,
					},
					path: "./src/lib/slices.ts",
					template:
						'import {{ pascalCase name }} from "@/components/slices/{{ pascalCase name }}"',
				});
			} else if (type === "Component") {
				// Add file to frontend
				actions.push({
					type: "add",
					path: "./src/components/{{pascalCase name}}.tsx",
					templateFile: "./config/plop-templates/component.hbs",
				});
			}

			return actions;
		},
	});
}
