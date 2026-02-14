# Valentine Notes

A React-based personal notes app with a Valentine theme, built for the Dicoding submission rubric (Advanced). The app supports searching, archiving, grouping by month-year, and validated note creation.

## Highlights
- Add, delete, archive, and restore notes
- Case-insensitive search with keyword highlighting
- Grouped notes by month and year
- Controlled form with 50-character title limit and remaining counter
- Validation: body must be at least 10 characters
- Responsive layout with a Valentine-inspired UI

## Tech Stack
- React (Vite)
- JavaScript (ESM)
- CSS

## Getting Started
1. Install dependencies
   ```bash
   npm install
   ```
2. Run development server
   ```bash
   npm run dev
   ```
3. Build for production
   ```bash
   npm run build
   ```

## Project Structure
```
src/
  components/
    App.jsx
    NoteInput.jsx
    NoteItem.jsx
    NotesList.jsx
    NoteSearch.jsx
    NoteActionButton.jsx
  styles/
    style.css
  utils/
    index.js
```

## Submission Notes
- Remove `node_modules` before creating the ZIP submission.
- Do not rename or remove existing `data-testid` attributes used for automated tests.

## License
This project is for educational submission purposes.
