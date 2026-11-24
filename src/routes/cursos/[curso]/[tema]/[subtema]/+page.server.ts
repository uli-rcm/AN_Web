import { Courses } from "$lib/server/course";
import { error } from "@sveltejs/kit";
import type { EntryGenerator, PageServerLoad } from "./$types";

export const entries: EntryGenerator = async function()
{
	try
	{
		await Courses.load("./src/lib/courses");
	}
	catch(err)
	{
		throw "Failed to load courses for entries";
	}

	return Object.entries(Courses.tree)
	.map(([curso, c]) => 
		Object.entries(c!.topics)
		.map(([tema, t]) =>
			Object.entries(t!.subtopics)
			.map(([subtema]) => ({
				curso,
				tema,
				subtema
			}))
		)
	).flat(3);
}

export const load: PageServerLoad = async function({
	params: {
		curso,
		tema,
		subtema
	}
})
{
	const course = Courses.tree[curso]

	if (course == undefined)
		throw error(404, `El curso ${curso} no existe.`)

	const topic = course?.topics[tema]

	if (topic == undefined)
		throw error(404, `El tema ${tema} no existe.`)

	const subtopic = topic?.subtopics[subtema];

	if (subtopic == undefined)
		throw error(404, `El subtema ${subtema} no existe.`)

	// Solo los datos que usa la página: el árbol de temas lleva títulos, no contenido.
	return {
		tree: Courses.courseTree[curso],
		course: { id: course.id, title: course.title, unit: course.unit },
		topic: { id: topic.id, title: topic.title },
		subtopic,
		current: [curso, tema, subtema] as [string, string, string]
	}
}