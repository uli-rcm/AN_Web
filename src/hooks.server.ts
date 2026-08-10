import type { ServerInit } from '@sveltejs/kit';
import { Courses } from "$lib/server/course";

export const init: ServerInit = async function()
{
	try {
		await Courses.load("./src/lib/courses");
		console.log("Loaded courses")
	}
	catch(err)
	{
		console.log("Failed to load courses");
		console.log(String(err));
	}
}