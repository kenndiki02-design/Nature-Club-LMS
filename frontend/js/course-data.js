'use strict';

window.LMS_COURSES = Object.freeze({
  'videography-basics': {
    title: 'Videography for Beginners',
    category: 'Media Production',
    level: 'Beginner',
    duration: '8 hours',
    description: 'Learn how to plan, record, and edit clear, engaging videos with the equipment you already have. By the end, you will produce a short video with intentional framing, clean audio, and a simple edit.',
    assignment: { title: 'Produce a Short Nature Video', brief: 'Plan and record a 60- to 90-second video about a local natural space. Include a clear beginning, middle, and end, steady footage, and audible narration or natural sound.' },
    topics: [
      { title: 'Camera Basics and Exposure', notes: 'Learn how resolution, frame rate, shutter speed, aperture, and ISO affect your footage. Practise changing one setting at a time so you can see how it changes the image.' },
      { title: 'Framing and Shot Composition', notes: 'Use shot size, camera angle, headroom, and the rule of thirds to guide a viewer\'s attention. Build a short sequence from wide, medium, and close-up shots.' },
      { title: 'Planning a Short Video', notes: 'Turn an idea into a brief, a simple storyboard, and a practical shot list. Planning helps you capture the coverage you need and avoid unnecessary filming.' },
      { title: 'Lighting for Natural-Looking Video', notes: 'Work with window light and basic three-point lighting to make subjects easy to see. Notice how the direction, softness, and colour of light change the mood.' },
      { title: 'Recording Clear Audio', notes: 'Choose a quiet location, place a microphone close to the speaker, and monitor recording levels. Clear sound is essential even when the picture is simple.' },
      { title: 'Editing and Exporting', notes: 'Arrange clips into a clear beginning, middle, and end, then refine cuts, sound, and colour. Export a version suited to its destination and add captions for accessibility.' }
    ]
  },
  'photography-masterclass': {
    title: 'Photography Masterclass',
    category: 'Photography',
    level: 'Beginner',
    duration: '6 hours',
    description: 'Build confidence with camera settings, composition, and natural light. Apply these skills to create thoughtful photographs of people, places, and the natural environment.',
    assignment: { title: 'Create a Photo Story', brief: 'Capture a five-image photo story about a local place or plant. Use varied framing, natural light, and captions that explain the subject without disturbing wildlife.' },
    topics: [
      { title: 'Understanding Your Camera', notes: 'Explore exposure, focus modes, lenses, and image formats. Practise adjusting aperture, shutter speed, and ISO to suit different scenes.' },
      { title: 'Composition and Visual Storytelling', notes: 'Use framing, leading lines, balance, and foreground detail to make a photograph easier to read. Consider what the image should communicate before pressing the shutter.' },
      { title: 'Working with Natural Light', notes: 'Observe how the direction and quality of daylight affect colour, contrast, and texture. Use shade, reflectors, and different times of day to shape the light.' },
      { title: 'Focus, Lenses, and Depth of Field', notes: 'Choose a focus point and lens that support the subject. Learn how aperture and distance affect the area that appears sharp.' },
      { title: 'Ethical Nature Photography', notes: 'Photograph wildlife and habitats without disturbing them or damaging the environment. Keep a respectful distance and follow site rules.' },
      { title: 'Editing and Sharing Images', notes: 'Make careful adjustments to exposure, colour, and cropping while preserving a natural result. Export images at an appropriate size and include useful captions.' }
    ]
  },
  'graphic-design-pro': {
    title: 'Graphic Design Pro',
    category: 'Graphic Design',
    level: 'Intermediate',
    duration: '10 hours',
    description: 'Develop a practical design process for posters, social graphics, and brand materials. Learn to make visual choices that support a clear message and work across common digital formats.',
    assignment: { title: 'Design a Conservation Poster', brief: 'Create a clear poster that encourages one practical conservation action. Use a readable type hierarchy, accessible colour contrast, and a layout that works on a phone screen.' },
    topics: [
      { title: 'Design Briefs and Visual Principles', notes: 'Translate an audience and communication goal into a concise design brief. Apply hierarchy, contrast, alignment, repetition, and proximity to organise information.' },
      { title: 'Colour Theory and Accessibility', notes: 'Build a palette using hue, value, and contrast to communicate a consistent mood. Check that text and important controls remain legible for different viewers.' },
      { title: 'Typography Fundamentals', notes: 'Choose typefaces and set size, line spacing, and measure to make text readable. Use a clear type hierarchy so viewers can scan the design.' },
      { title: 'Layout and Composition', notes: 'Use grids, spacing, and visual balance to connect related content. Adapt a composition for different sizes without losing its main message.' },
      { title: 'Logo and Brand Systems', notes: 'Create a simple identity that remains recognisable at different sizes. Prepare colour, monochrome, and clear-space variations for consistent use.' },
      { title: 'Portfolio and Presentation', notes: 'Present the brief, design choices, and final work in a concise case study. Include process examples and explain how feedback informed revisions.' }
    ]
  },
  'web-design-essentials': {
    title: 'Web Design Essentials',
    category: 'Web Design',
    level: 'Beginner',
    duration: '7 hours',
    description: 'Plan and prototype accessible, responsive web pages around real user needs. Practise turning information into a clear structure and testing your design before handoff.',
    assignment: { title: 'Prototype a Course Page', brief: 'Create a responsive wireframe for a course page. Show the course goal, topic list, and one clear next action, then explain how your layout supports keyboard and mobile users.' },
    topics: [
      { title: 'User Needs and Page Goals', notes: 'Identify the audience, their main tasks, and the purpose of each page. Use those needs to decide what information should be most prominent.' },
      { title: 'Information Architecture and Wireframes', notes: 'Group related content and create a simple navigation structure. Sketch low-fidelity wireframes to test layout before choosing visual details.' },
      { title: 'Visual Design Systems', notes: 'Define a small, consistent set of colours, type styles, spacing, and reusable components. Check contrast and keep controls visually distinct.' },
      { title: 'Responsive Layouts', notes: 'Design layouts that adapt to narrow and wide screens without losing content or functionality. Use flexible grids and test real breakpoints.' },
      { title: 'Prototyping and Usability Testing', notes: 'Connect key screens into a prototype and ask representative users to complete common tasks. Record where they hesitate and revise the design.' },
      { title: 'Accessibility and Design Handoff', notes: 'Check keyboard focus, readable text, labels, and meaningful heading order. Document component states and assets so a developer can implement the design accurately.' }
    ]
  },
  'web-development-bootcamp': {
    title: 'Web Development Bootcamp',
    category: 'Web Development',
    level: 'Intermediate',
    duration: '12 hours',
    description: 'Build responsive web pages with semantic HTML, modern CSS, and practical JavaScript. Finish with a small project that uses accessible controls and works across screen sizes.',
    assignment: { title: 'Build a Responsive Learning Page', brief: 'Create a small learning page with semantic headings, a responsive layout, and one working interactive control. Test it at mobile and desktop widths and describe your checks.' },
    topics: [
      { title: 'Semantic HTML and Page Structure', notes: 'Use headings, landmarks, links, forms, and buttons according to their purpose. Semantic structure improves accessibility and makes pages easier to maintain.' },
      { title: 'CSS Layout and Responsive Design', notes: 'Use the box model, Flexbox, Grid, and media queries to create adaptable layouts. Test content at narrow widths rather than relying on a single screen size.' },
      { title: 'JavaScript Fundamentals', notes: 'Practise variables, functions, arrays, objects, and conditional logic. Break a task into small steps and use the browser console to inspect results.' },
      { title: 'DOM Events and Forms', notes: 'Select page elements, respond to user events, and validate form input. Provide clear feedback when an action succeeds or needs correction.' },
      { title: 'Working with Data and APIs', notes: 'Read structured data and understand how a page can request information from an API. Handle loading, empty, and error states clearly.' },
      { title: 'Testing and Publishing a Project', notes: 'Check links, forms, keyboard navigation, and responsive layouts before release. Publish the project and verify that its assets load from the deployed site.' }
    ]
  },
  'online-marketing': {
    title: 'Online Marketing',
    category: 'Digital Marketing',
    level: 'Beginner',
    duration: '5 hours',
    description: 'Learn how to plan digital campaigns around a specific audience and measurable goal. Explore search, content, social, and email channels, then use basic analytics to improve results.',
    assignment: { title: 'Plan a Conservation Campaign', brief: 'Prepare a one-week digital campaign for a conservation message. Name the audience and goal, choose suitable channels, draft one example post, and identify how you will measure results.' },
    topics: [
      { title: 'Audience, Goals, and Value Proposition', notes: 'Describe the people you want to reach and the problem your offer helps solve. Choose a measurable campaign goal before selecting channels.' },
      { title: 'Search Engine Optimisation', notes: 'Research the language people use when searching and organise useful content around those needs. Write clear page titles and descriptions without keyword stuffing.' },
      { title: 'Content Planning', notes: 'Choose topics that answer real questions and create a practical publishing schedule. Match each piece of content to an audience need and a next step.' },
      { title: 'Social Media Campaigns', notes: 'Select platforms based on audience and format rather than posting everywhere. Use a consistent message, accessible media, and a clear call to action.' },
      { title: 'Email and Conversion', notes: 'Write concise emails with a relevant subject line and one clear next step. Make sign-up and unsubscribe expectations easy to understand.' },
      { title: 'Analytics and Improvement', notes: 'Track a small set of measures tied to your campaign goal. Compare results over time and test one improvement at a time.' }
    ]
  },
  'advanced-videography': {
    title: 'Advanced Videography',
    category: 'Media Production',
    level: 'Advanced',
    duration: '14 hours',
    description: 'Refine production, lighting, camera movement, editing, and colour workflows for more polished video projects. Plan each creative choice around the story and the needs of its audience.',
    assignment: { title: 'Create a Short Documentary Sequence', brief: 'Plan and edit a two-minute documentary sequence about a local environmental topic. Include an interview or narration, purposeful camera movement, consistent colour, and captions.' },
    topics: [
      { title: 'Advanced Camera Movement', notes: 'Use motivated movement, stable support, and repeatable camera paths to guide attention. Choose movement only when it strengthens the scene.' },
      { title: 'Lighting and Production Sound', notes: 'Shape contrast and mood with controlled key, fill, and background light. Plan microphone placement and room sound before recording.' },
      { title: 'Multi-Camera and Continuity', notes: 'Match exposure, white balance, screen direction, and eyelines across shots. Continuity helps viewers follow action without distraction.' },
      { title: 'Colour Correction and Grading', notes: 'Correct exposure and white balance before applying a creative look. Keep skin tones and scene-to-scene colour consistent.' },
      { title: 'Motion Graphics and Visual Effects', notes: 'Use titles and effects to clarify information rather than distract from the story. Keep typography, timing, and movement consistent with the project.' },
      { title: 'Finishing and Delivery', notes: 'Review picture, sound, captions, and credits before export. Choose a delivery format suited to the platform and keep a high-quality master.' }
    ]
  }
});
