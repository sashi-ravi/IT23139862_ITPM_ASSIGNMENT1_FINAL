# IT3040 – ITPM Assignment 1

## Automated Testing of Singlish-to-Sinhala Transliteration System

### Student Details

- Registration Number: IT23139862
- Degree Programme: BSc (Hons) in Information Technology
- Module: IT3040 – IT Project Management (ITPM)
- Assignment: 01
- Option Selected: Option 1 – Singlish to Sinhala
- Git hub link - https://github.com/sashi-ravi/IT23139862_ITPM_ASSINGMENT1.git

### Project Objective

The objective of this project is to evaluate the accuracy, robustness, and usability of the Singlish-to-Sinhala transliteration system available at:
https://www.swifttranslator.com/

The evaluation focuses on:

- Correct conversion of Singlish input into Sinhala output
- Handling of incorrect or invalid inputs
- Stability and usability of the user interface under different input conditions

Backend APIs, performance testing, and security testing are not included as per assignment instructions.

---

### Test Scope

The project includes:

- 24 Positive Functional Test Cases
- 10 Negative Functional Test Cases
- 1 UI Test Case (real-time output update)

Test cases cover:

- Sentence structures (simple, compound, complex)
- Interrogative and imperative forms
- Positive and negative sentence forms
- Daily conversational language
- Polite vs informal phrasing
- Mixed Singlish and English content
- Punctuation, numeric values, and formatting
- Input length variations (Short, Medium, Long)
- Edge cases such as empty input
- UI behavior (real-time conversion)

---

### Automation Tool

- Tool: Playwright
- Language: JavaScript
- Browser: Chromium

---

### Project Structure

-java Script project
-inside the tests folder - swifttranslator.spec.js ,testdata.js files
-swifttranslator.spec.js file has the Positive Functional Tests block ,Negative Functional Tests block, UI Functional Tests block. here i created my ui test inside this file

- testdata.js has all the test data values.

### Commands

-npm init playwright@latest
-npm install -D @playwright/test
-npx playwright install
-npx playwright show-report
-run command- npx playwright test
