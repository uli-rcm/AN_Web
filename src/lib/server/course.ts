import MarkdownIt from 'markdown-it';
import fm from 'markdown-it-front-matter';
import anchor from 'markdown-it-anchor';
import mathjax3 from 'markdown-it-mathjax3';
import yaml from "js-yaml";

import { join } from "path";
import { readdir, readFile } from "fs/promises";
import type { CourseTree, CourseTopicTree, SubtopicPageData, TopicPageData, TableOfContents, Heading, HeadingLevel, Heading6 } from "$lib/types/course";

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
			html: true
		});
		md.use(mathjax3);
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
			const courses = await readdir(coursesPath, {
				withFileTypes: true
			});

			for (const courseD of courses)
			{
				if (!courseD.isDirectory() || courseD.name.startsWith("."))
					continue;

				const course = courseD.name;
				const courseID = slugify(course);

				this.tree[courseID] = {
					id: courseID,
					title: course,
					topics: {}
				};
				this.courseTree[courseID] = [];

				const courseTopicsPath = join(coursesPath, course);
				const topics = await readdir(courseTopicsPath, {
					withFileTypes: true
				});
				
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

					const subtopics = await readdir(courseSubtopicsPath, {
						withFileTypes: true
					});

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
							description
						} = meta;

						this.tree[courseID]
						.topics[topicID]
						.subtopics[subtopicID] = {
							id: subtopicID,
							title,
							number,
							description,
							content: compiled,
							tableOfContents,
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
						t?.[1].push(subtopic!);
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

      	const slug = slugify(title);
    		
    		const heading = level != 6 ? {
    			level,
    			title,
    			slug,
    			subheadings: [],
    		} : {
    			level,
    			title,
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