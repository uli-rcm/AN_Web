import { Courses } from "$lib/server/course";
import type { PageServerLoad } from "./$types";


export const load: PageServerLoad = async function({

})
{
	return {
		tree: Courses.tree
	}
}