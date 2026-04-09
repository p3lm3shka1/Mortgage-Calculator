# Frontend Mentor - Mortgage Repayment Calculator

![preview](./preview.jpg)

## About

A solution for the [Mortgage Repayment Calculator](https://www.frontendmentor.io/challenges/mortgage-repayment-calculator-Galx1LXK73) challenge from Frontend Mentor.

A mortgage payment calculator where the user enters the loan amount, term, and interest rate, selects the mortgage type (Repayment / Interest Only), and gets the monthly payment and total repayment amount.

## Tech Stack

- React
- SCSS (BEM)
- Vite

## Features

- Monthly payment calculation (Repayment & Interest Only)
- Form validation with error highlighting
- Focus on the first empty field on error (`useRef`)
- Active field states (focus, hover, error)
- "Clear All" button — native `type="reset"` + `onReset`
- Uncontrolled inputs + `FormData`
- Responsive layout (desktop / mobile)

## Project Structure

```
src/
├── assets/
│   ├── fonts/
│   └── images/
│       ├── icon-calculator.svg
│       └── illustration-empty.svg
├── components/
│   ├── Calculator/
│   │   ├── Calculator.jsx
│   │   └── Calculator.scss
│   └── Results/
│       ├── Results.jsx
│       └── Results.scss
├── styles/
│   ├── _global.scss
│   ├── _reset.scss
│   └── _variables.scss
├── App.jsx
├── App.scss
└── main.jsx
```

## Screenshots

### Desktop

![desktop](./public/design/desktop-design-empty.jpg)

### Mobile

![mobile](./public/design/mobile-design-empty.jpg)

### Validation

![validation](./public/design/error-states.jpg)


## Live URL

[Live](https://mortgage-calculator-p3lm.vercel.app/)

## Author

- GitHub: [p3lm3shka1](https://github.com/p3lm3shka1)
- Frontend Mentor: [p3lm3shka1](https://www.frontendmentor.io/profile/p3lm3shka1)
