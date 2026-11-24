import { Courses } from "$lib/server/course";
import type { PageServerLoad } from "./$types";

// La página de inicio solo necesita un resumen de cada curso (no el contenido).
export const load: PageServerLoad = async function()
{
	const courses = Object.values(Courses.tree)
	.filter(course => course != undefined)
	.map(course => {
		const topics = (Courses.courseTree[course!.id] ?? [])
		.map(([topic, subtopics]) => ({
			id: topic.id,
			number: parseInt(topic.title) || 0,
			title: topic.title.replace(/^\d+\s+/, ""),
			subtopics: subtopics.length,
			href: subtopics.length
				? `/cursos/${course!.id}/${topic.id}/${subtopics[0].id}/`
				: null,
		}));

		return {
			id: course!.id,
			title: course!.title,
			description: course!.description,
			icon: course!.icon,
			color: course!.color,
			unit: course!.unit,
			subunits: course!.subunits,
			topics,
			subtopics: topics.reduce((total, topic) => total + topic.subtopics, 0),
			href: topics.find(topic => topic.href)?.href ?? "/",
		};
	});

	return { courses };
}
