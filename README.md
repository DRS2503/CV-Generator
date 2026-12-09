# CV Generator
 
A small React app for building a one-page CV. Fill in your personal info, education, and work experience in a form, then hit **Submit** to see it rendered as a clean, resume-style page. Hit **Edit** to go back and make changes.
 
## Screenshots
 
**Edit mode**
 
![CV form in edit mode](./src/assets/cv-form-picture.png)
 
**Submitted CV**
 
![Rendered CV after submitting](./src/assets/cv-result.png)
 
## Features
 
- **Edit / Submit toggle** to switch between the form and the finished CV view
- **Personal info** section for name, phone number, and email
- **Education** section with university, degree, graduation year, and GPA
- **Work experience** section with company, role, start/end dates, and a multi-line description
- **Add and delete entries** for both education and work experience
- Pre-filled sample data so you can see how the layout works right away
 
## Tech Stack
 
- [React 19](https://react.dev/)
- [Vite](https://vite.dev/) for the dev server and build tooling
- [ESLint](https://eslint.org/) with the React Hooks and React Refresh plugins
- Plain CSS for styling
 
## Getting Started
 
### Prerequisites
 
- [Node.js](https://nodejs.org/) (a current LTS release is recommended)
- npm (included with Node.js)
 
### Installation
 
```bash
# Clone the repository
git clone <your-repo-url>
cd cv-generator
 
# Install dependencies
npm install
```
 
### Run the development server
 
```bash
npm run dev
```
 
Then open the local URL printed in the terminal (usually `http://localhost:5173`).