# Frontend Mentor - Testimonials grid section solution

This is a solution to the [Testimonials grid section challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/testimonials-grid-section-Nnw6J7Un7). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size

### Screenshot

![Desktop Preview](./public/desktop-preview.png)
![Mobile Preview](./public/mobile-preview.png)

### Links

- Solution URL: https://www.frontendmentor.io/solutions/testimonials-grid-section-react-tailwind-vite-XXXX
- Live Site URL: https://your-live-site-url.com

## My process

### Built with

- Semantic HTML5 markup
- Mobile-first workflow
- CSS Grid for layout structure
- Flexbox for component alignment
- [React](https://reactjs.org/) with Vite
- [Tailwind CSS](https://tailwindcss.com/) for utility-first styling

### What I learned

Through this challenge, I focused heavily on **semantic HTML structure inside a React application**.  
Instead of treating everything as generic `<div>` elements, I intentionally used:

- `<section>` to group related testimonials
- `<article>` for each individual testimonial
- `<header>` to contain author identity
- `<blockquote>` for quoted testimonial content

I also reinforced best practices around accessibility, such as:

- Using a visually hidden `<h1>` (`sr-only`) to preserve proper heading hierarchy
- Writing meaningful `alt` text for avatar images
- Marking decorative images as `aria-hidden`
- Ensuring external links open safely in new tabs

From a layout perspective, this project was a great exercise in combining **CSS Grid for macro layout** and **Flexbox for micro alignment**, all while keeping the markup clean and readable.

### Continued development

In future projects, I want to continue improving on:

- Accessibility-first component design in React
- Writing scalable semantic layouts for larger applications
- Refining Tailwind utility composition to keep class lists readable
- Abstracting repeated UI patterns into reusable components

### Useful resources

- [MDN Web Docs – Semantic HTML](https://developer.mozilla.org/en-US/docs/Glossary/Semantics)  
  Helped reinforce when and why to use elements like `section`, `article`, and `blockquote`.

- [Tailwind CSS Documentation](https://tailwindcss.com/docs)  
  Essential reference for building responsive layouts efficiently.

- [Frontend Mentor Community Solutions](https://www.frontendmentor.io/solutions)  
  Useful for comparing layout strategies and accessibility approaches.

### AI Collaboration

AI tools were used as a development assistant during this project.

- **Tool used:** ChatGPT  
- **How it helped:**  
  - Debugging JSX and React warnings  
  - Reviewing semantic HTML structure  
  - Improving accessibility and best practices  
- **Outcome:**  
  The AI acted as a second pair of eyes, helping validate decisions rather than replacing hands-on coding.

## Author

- Portfolio - [Personal Website](https://zyalwfie.com)
- GitHub - [Ziyad Alwafie](https://github.com/zyalwfie)
- Frontend Mentor - [@zyalwfie](https://www.frontendmentor.io/profile/zyalwfie)