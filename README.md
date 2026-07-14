# The Catalog — Course Index

A multi-page course catalog built with React and React Router, styled
like a library card catalog (index cards, drawer tabs, stamped badges).

## Run it locally

```bash
npm install
npm run dev
```

Then open the printed localhost URL in your browser.

## Routes

| Path                     | Page          | Notes                              |
|---------------------------|---------------|-------------------------------------|
| `/`                        | Home          | Grid of all courses                |
| `/courses/:slug`           | Course Detail | Shows "Course not found" for a bad slug |
| `/category/:category`      | Category      | Filters courses, e.g. `/category/Beginner` |
| any other path             | 404           | Catch-all not-found page           |

## Stack

- React 19 + Vite
- react-router (BrowserRouter, Routes, Route, Link, NavLink, useParams, useNavigate)

## Project structure

```
src/
  data/courses.js       — course data (id, title, category, duration, description, topics)
  components/
    Navbar.jsx           — site nav, uses NavLink for active-link styling
    CourseCard.jsx        — reusable card, used on Home and Category pages
  pages/
    Home.jsx
    CourseDetail.jsx
    Category.jsx
    NotFound.jsx
  App.jsx                — route definitions
  main.jsx                — app entry point
```
