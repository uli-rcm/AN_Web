import MarkdownIt from 'markdown-it';
import fm from 'markdown-it-front-matter';
import anchor from 'markdown-it-anchor';
import mathjax3 from 'markdown-it-mathjax3';
import yaml from "js-yaml";

import { join } from "path";
import { readdir, readFile } from "fs/promises";
import type { CourseTree, CourseTopicTree, SubtopicPageData, TopicPageData, TableOfContents, Heading, HeadingLevel, Heading6 } from "$lib/types/course";


// ---------- Resaltado de código (cuadernos de Python) ----------

const PY_KEYWORDS = new Set([
	"False", "None", "True", "and", "as", "assert", "async", "await", "break",
	"class", "continue", "def", "del", "elif", "else", "except", "finally", "for",
	"from", "global", "if", "import", "in", "is", "lambda", "nonlocal", "not", "or",
	"pass", "raise", "return", "try", "while", "with", "yield",
]);

const PY_BUILTINS = new Set([
	"abs", "all", "any", "bool", "complex", "dict", "display", "enumerate", "float",
	"int", "len", "list", "max", "min", "print", "range", "round", "set", "sorted",
	"str", "sum", "tuple", "type", "zip",
]);

const PY_TOKEN = /(#[^\n]*)|((?:\b[rRbBuUfF]{1,2})?(?:"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'))|(\b\d+\.?\d*(?:[eE][+-]?\d+)?j?\b|\.\d+(?:[eE][+-]?\d+)?\b)|(\b[A-Za-z_]\w*\b)/g;

function escapeHtml(text: string)
{
	return text
	.replace(/&/g, "&amp;")
	.replace(/</g, "&lt;")
	.replace(/>/g, "&gt;");
}

function highlightPython(code: string)
{
	let out = "";
	let last = 0;
	let prev = "";

	for (const m of code.matchAll(PY_TOKEN))
	{
		const [token, comment, string, number, word] = m;
		const index = m.index ?? 0;
		let cls = "";

		if (comment) cls = "com";
		else if (string) cls = "str";
		else if (number) cls = "num";
		else if (word)
		{
			if (PY_KEYWORDS.has(word)) cls = "kw";
			else if (prev == "def" || prev == "class") cls = "fn";
			else if (PY_BUILTINS.has(word) && /^\s*\(/.test(code.slice(index + word.length))) cls = "bi";
			prev = word;
		}

		out += escapeHtml(code.slice(last, index));
		// Un token de varias líneas (cadena triple) se parte para no cruzar renglones
		out += cls
			? escapeHtml(token).split("\n").map(parte => `<span class="tok-${cls}">${parte}</span>`).join("\n")
			: escapeHtml(token);
		last = index + token.length;
	}

	return out + escapeHtml(code.slice(last));
}

// Celda de código (```python): encabezado con el número de celda (contador de CSS) y
// un botón para copiar; cada renglón va en su propio <span> para numerar las líneas.
function renderCode(code: string)
{
	const lineas = highlightPython(code.replace(/\n$/, ""))
	.split("\n")
	.map(linea => `<span class="ln">${linea}</span>`)
	.join("\n");

	return `<div class="nb-cell">` +
		`<div class="nb-head"><span class="nb-label">Celda</span>` +
		`<button type="button" class="nb-copy" title="Copiar el código de esta celda" aria-live="polite">Copiar</button></div>` +
		`<pre class="nb-code"><code>${lineas}</code></pre>` +
		`</div>\n`;
}

// Salida de texto de una celda (```output)
function renderOutput(text: string)
{
	return `<pre class="nb-output nb-salida"><code>${escapeHtml(text.replace(/\n$/, ""))}</code></pre>\n`;
}

// Orden numérico de carpetas ("2 …" antes que "10 …"), sin depender del sistema de archivos
function byName(a: { name: string }, b: { name: string })
{
	return a.name.localeCompare(b.name, "es", { numeric: true });
}


function slugify(text: string)
{
	return text
	.toLowerCase()
	.normalize("NFKD")
	.replace(/[^a-z0-9\s-]/g, "")
	.replace(/[\s-]+/g, "-")
}

export class Courses
{
	private static initialized = false;

	public static readonly tree: CourseTree = {};

	public static readonly courseTree: CourseTopicTree = {};

	public static async load(coursesPath: string)
	{
		if (this.initialized)
			return;

		this.initialized = true;

		let meta: SubtopicPageData = {} as any;

		const md = new MarkdownIt({
			html: true,
		});
		md.use(mathjax3);

		const fence = md.renderer.rules.fence!;
		md.renderer.rules.fence = (tokens, idx, options, env, self) => {
			const { content, info } = tokens[idx];
			const lang = info.trim().split(/\s+/)[0];

			if (lang == "python")
				return renderCode(content);

			if (lang == "output")
				return renderOutput(content);

			return fence(tokens, idx, options, env, self);
		};

		// Cada fórmula trae su propia hoja de estilos de MathJax (≈3 KB, siempre la
		// misma). Se quita de cada fórmula y se incluye una sola vez por página.
		let mathCss = "";
		const quitarEstilo = (html: string) =>
			html.replace(/<style>([\s\S]*?)<\/style>/g, (_, css: string) => {
				if (!mathCss)
					mathCss = css.replace(/#mjx-[0-9a-f]+/g, 'span[id^="mjx-"]');
				return "";
			});

		// Además, el plugin rodea cada fórmula en línea con saltos de línea y sangría,
		// que el navegador muestra como un espacio extra (p. ej. "h ." en lugar de "h.").
		const mathInline = md.renderer.rules.math_inline!;
		md.renderer.rules.math_inline = (tokens, idx, options, env, self) =>
			quitarEstilo(mathInline(tokens, idx, options, env, self))
				.trim()
				.replace(/>\s+</g, "><");

		const mathBlock = md.renderer.rules.math_block!;
		md.renderer.rules.math_block = (tokens, idx, options, env, self) =>
			quitarEstilo(mathBlock(tokens, idx, options, env, self));
		md.use(anchor, { slugify });
		md.use(fm, (str: string) => {
			meta = yaml.load(str) as SubtopicPageData;
		});

		const defaultTableOpen =
		md.renderer.rules.table_open ??
		((tokens, idx, options, env, self) =>
			self.renderToken(tokens, idx, options));

		const defaultTableClose =
		md.renderer.rules.table_close ??
		((tokens, idx, options, env, self) =>
			self.renderToken(tokens, idx, options));

		md.renderer.rules.table_open = (tokens, idx, options, env, self) => {
			return `<div class="table-container">` +
			defaultTableOpen(tokens, idx, options, env, self);
		};

		md.renderer.rules.table_close = (tokens, idx, options, env, self) => {
			return defaultTableClose(tokens, idx, options, env, self) +
			`</div>`;
		};

		try {
			const courses = (await readdir(coursesPath, {
				withFileTypes: true
			})).sort(byName);

			for (const courseD of courses)
			{
				if (!courseD.isDirectory() || courseD.name.startsWith("."))
					continue;

				const course = courseD.name;
				const courseID = slugify(course);

				// Datos opcionales del curso en curso.yml: descripción, ícono, color y cómo se
				// llaman sus unidades (p. ej. "Clase" y "secciones"; por omisión, temas y subtemas)
				let info: {
					descripcion?: string, icono?: string, color?: string,
					unidad?: string, subunidades?: string
				} = {};
				try
				{
					const raw = await readFile(join(coursesPath, course, "curso.yml"));
					info = (yaml.load(String(raw)) ?? {}) as typeof info;
				}
				catch {}

				this.tree[courseID] = {
					id: courseID,
					title: course,
					description: info.descripcion ?? "",
					icon: info.icono ?? "",
					color: info.color ?? "",
					unit: info.unidad ?? "",
					subunits: info.subunidades ?? "",
					topics: {}
				};
				this.courseTree[courseID] = [];

				const courseTopicsPath = join(coursesPath, course);
				const topics = (await readdir(courseTopicsPath, {
					withFileTypes: true
				})).sort(byName);
				
				for (const topicFile of topics)
				{
					if (!topicFile.isDirectory() || topicFile.name.startsWith("."))
						continue;

					const topic = topicFile.name;
					const topicID = slugify(topic);

					const courseSubtopicsPath = join(courseTopicsPath, topic);

					this.tree[courseID].topics[topicID] = {
						id: topicID,
						title: topic,
						subtopics: {}
					};

					this.courseTree[courseID].push([{
						id: topicID,
						title: topic,
					}, []]);

					const subtopics = (await readdir(courseSubtopicsPath, {
						withFileTypes: true
					})).sort(byName);

					for (const subtopicFile of subtopics)
					{
						if (!subtopicFile.isDirectory())
							continue;

						const subtopic = subtopicFile.name;
						const subtopicID = slugify(subtopic);

						const contentFile = join(
							courseSubtopicsPath, 
							subtopic, 
							"content.md"
						);
						const source = String(await readFile(contentFile));
						const compiled = md.render(source);

						if (compiled == null)
							throw "No MD result from " + contentFile;
						
						const tableOfContents = this.generateTOC(md, source);

						const {
							title,
							number,
							description,
							hasVideo,
							videoLink
						} = meta;

						this.tree[courseID]
						.topics[topicID]
						.subtopics[subtopicID] = {
							id: subtopicID,
							title,
							number,
							description,
							content: compiled.includes("<mjx-container")
								? `<style>${mathCss}</style>` + compiled
								: compiled,
							tableOfContents,
							hasVideo,
							videoLink: videoLink as string
						};
					}
				}
			}

			for (const course of Object.values(this.tree))
				for (const topic of Object.values(course!.topics))
				{
					const t = this.courseTree[course!.id]
					.find(([{ title }]) => title == topic!.title)

					for (const subtopic of Object.values(topic!.subtopics).
						sort((a, b) => a!.number - b!.number))
					{
						// Solo lo necesario para el menú (sin el contenido de cada página)
						t?.[1].push({
							id: subtopic!.id,
							title: subtopic!.title,
							number: subtopic!.number,
						});
					}
				}
		}
		catch(err)
		{
			throw "Failed to compile courses: " + String(err);
		}
	}

	private static generateTOC(md: MarkdownIt, source: string)
	: TableOfContents
	{
		const tokens = md.parse(source, {})
		const toc: TableOfContents = {
			headings: []
		};

		const headStack: Heading[] = [];

		for (let i = 0; i < tokens.length; i++)
		{
			if (tokens[i].type == "heading_open")
			{
      	const level = parseInt(tokens[i].tag.slice(1), 10) as (
      		HeadingLevel
      	);
      	const title = tokens[i + 1].content;

      	// Mismo id que genera markdown-it-anchor (incluye sufijos -1, -2 de títulos repetidos)
      	const slug = tokens[i].attrGet("id") ?? slugify(title);

      	// Título con fórmulas ya renderizadas para el índice lateral
      	const html = md.renderInline(title);
    		
    		const heading = level != 6 ? {
    			level,
    			title,
    			html,
    			slug,
    			subheadings: [],
    		} : {
    			level,
    			title,
    			html,
    			slug,
    		} as Heading6

      	if (headStack.length == 0)
      	{
      		headStack.unshift(heading);
      		toc.headings.push(heading as Heading);
      	}

      	else if (headStack[0].level == level)
      	{
      		headStack.shift();
      		if (headStack.length == 0)
      		{
	      		headStack.unshift(heading);
	      		toc.headings.push(heading as Heading);
      		}
      		else
      		{
      			(headStack[0] as any).subheadings.push(heading as Heading);
      			headStack.unshift(heading);
      		}
      	}

      	else if (headStack[0].level < level)
      	{
      		(headStack[0] as any).subheadings.push(heading as Heading);
      		headStack.unshift(heading);
      	}

      	else {
      		do
      		{
      			headStack.shift();
      		}
      		while (headStack.length && headStack[0].level >= level);

      		if (headStack.length == 0)
      		{
	      		headStack.unshift(heading);
	      		toc.headings.push(heading as Heading);
      		}
      		else
      		{
      			(headStack[0] as any).subheadings.push(heading as Heading);
      			headStack.unshift(heading);
      		}
      	}
			}
		}

		return toc;
	}
}