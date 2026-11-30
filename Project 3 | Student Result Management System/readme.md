# Project 3 – Student Result Management System

A responsive, frontend-based Student Result Management System developed using **HTML5, Bootstrap 5, and JavaScript**.

This project allows students to enter their personal and academic identification details and view their examination results through a dynamically generated results table.

---

## Project Overview

The Student Result Management System is designed to demonstrate how HTML forms, Bootstrap components, and JavaScript DOM manipulation can work together to create an interactive web application.

Students can enter their details, submit the form, and view their academic performance, including total marks, average, grade, and pass/fail status.

**Note:** This is a frontend practice project. Student marks are currently hardcoded in the HTML. No database or backend is connected.

---

## Screenshots

## Details Submission Form : 
![Details Submission Form](screenshots/detailsform.png)

## Form with values entered and spinner (Loading effect) in Submit button and a dismissible alert box
![Form with values entered](screenshots/form_values_entered.png)

## Displaying the result of the student as a table :
![Displaying the result as a table](screenshots/resulttable.png)


## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Creating the webpage structure and form |
| Bootstrap 5.2.3 | Styling, responsive layout and UI components |
| JavaScript | Form validation, calculations and DOM manipulation |
| CSS | Bootstrap styling through CDN |

---

## Features

### 1. Responsive Navigation Bar
- Bootstrap responsive navbar.
- Hamburger menu for smaller screens.
- Navigation links for Home and View Results.

### 2. Student Details Form

The form collects the following information:

- Full Name
- Email Address
- Register Number
- Date of Birth
- Admit Card ID
- School Code

### 3. Form Validation

JavaScript is used to validate the submitted information.

- Checks whether required fields are empty.
- Validates the email format.
- Checks the register number length.
- Checks the admit card ID length.
- Validates the school code.
- Highlights invalid fields using Bootstrap's `border-danger` class.

### 4. Loading Animation
- Displays a Bootstrap spinner after successful validation.
- Shows a dismissible success alert.
- Uses JavaScript `setInterval()` to simulate a loading delay.

### 5. Student Results Table

Displays the following academic details:

| Subject | Marks |
|---|---:|
| Web Programming | 100 |
| Python | 100 |
| Data Structures in C | 100 |
| Attendance | 100 |

### 6. Automatic Result Calculation

JavaScript calculates the total and average marks.

**Total Marks:**

Total = Web Programming + Python + Data Structures in C

**Average:**

Average = Total / 3

### 7. Grade Calculation

Grades are assigned based on the average marks:

| Average | Grade |
|---|---|
| 90 and above | A |
| 75–89.99 | B |
| 50–74.99 | C |
| Below 50 | D |

### 8. Pass/Fail Calculation

- A student passes if they score at least 50 marks in all three subjects.
- If the student scores below 50 in any subject, the result is Fail.

### 9. Dynamic Progress Bars and Badges

Bootstrap progress bars dynamically display:

- Total marks
- Average marks
- Grade
- Graduation status

Bootstrap badges visually indicate the Pass/Fail result.

---

## JavaScript Concepts Practised

This project helped practise the following JavaScript concepts:

- Variables using `let`
- DOM selection using `getElementById()`
- Event handling using `addEventListener()`
- Conditional statements (`if`, `else if`, `else`)
- Relational operators
- Logical operators (`&&`, `||`, `!`)
- Arithmetic operators
- Type conversion using `Number()`
- String properties and methods (`value`, `length`, `textContent`)
- DOM manipulation
- `classList.add()` and `classList.remove()`
- `setAttribute()` and `removeAttribute()`
- `hasAttribute()`
- `checkValidity()`
- `setInterval()` and `clearInterval()`
- Dynamic styling using `style.width`

---

## Bootstrap Components Practised

- Responsive Navbar
- Navbar Toggler
- Cards
- Forms and Form Controls
- Buttons
- Alerts
- Spinners
- Tables
- Progress Bars
- Badges
- Utility Classes
- Responsive Containers

---

## Project Structure

```text
Project 3 - Student Result Management System/
│
├── index.html
├── script.js
└── README.md
```

---

## How to Run the Project

1. Clone or download this repository.
2. Open the project folder.
3. Open `index.html` in your web browser.
4. Enter the required student details.
5. Click the Submit button.
6. View the calculated student results.

**Note:** An internet connection is required to load Bootstrap through the CDN.

---

## Future Improvements

- Integrate a backend to retrieve actual student records.
- Store student information in a database.
- Allow dynamic entry of subject marks.
- Add individual student result searches.
- Improve validation with more detailed error messages.
- Add authentication for student access.

---

## Learning Outcome

Through this project, I practised combining Bootstrap components with JavaScript to build an interactive frontend application. It strengthened my understanding of form validation, DOM manipulation, event handling, conditional logic, arithmetic calculations, and dynamic UI updates.

---

**Project Type:** Frontend Development Practice

**Project Number:** 03
