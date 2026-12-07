
export type HeadingLevel = (
	1 | 2 | 3 | 4 | 5 | 6
)

export type BaseHeading =
{
	level: HeadingLevel
	title: string
	html: string
	slug: string
}

export type Heading6 = BaseHeading &
{
	level: 6
}

export type Heading5 = BaseHeading &
{
	level: 5
	subheadings: Heading6[]
}

export type Heading4 = BaseHeading &
{
	level: 4
	subheadings: Heading5[]
}

export type Heading3 = BaseHeading &
{
	level: 3
	subheadings: Heading4[]
}

export type Heading2 = BaseHeading &
{
	level: 2
	subheadings: Heading3[]
}

export type Heading1 = BaseHeading &
{
	level: 1
	subheadings: Heading2[]
}

export type Heading =
(
	| Heading1
	| Heading2
	| Heading3
	| Heading4
	| Heading5
	| Heading6
)

export type TableOfContents =
{
	headings: Heading[]
}

export type SubtopicPageData =
{
	title: string
	number: number
	description: string
	hasVideo?: boolean
	videoLink?: string
}

export type TopicPageData =
{
	title: string
}

export type Subtopic =
{
	id: string
	title: string
	number: number
	description: string
	content: string
	tableOfContents: TableOfContents
} & (
	{
		hasVideo?: false
	}
	|
	{
		hasVideo: true
		videoLink: string
	}
)

export type Topic =
{
	id: string
	title: string
	subtopics: {
		[subtopic: string]: Subtopic | undefined
	}
}

export type Course =
{
	id: string
	title: string
	description: string
	icon: string
	color: string
	unit: string
	subunits: string
	topics: {
		[topic: string]: Topic | undefined
	}
}

export type CourseTree =
{
	[course: string]: Course | undefined
}

export type SubtopicSummary = Pick<Subtopic, "id" | "title" | "number">

export type TopicTree = [Omit<Topic, "subtopics">, SubtopicSummary[]][]

export type CourseTopicTree =
{
	[course: string]: TopicTree
}