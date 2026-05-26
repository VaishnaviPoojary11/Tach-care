# Healthcare Dashboard

A responsive healthcare analytics dashboard built with HTML5, CSS3, vanilla JavaScript, and Chart.js.

## Project Structure

```
project/
├── index.html
├── style.css
├── script.js
├── assets/
│   ├── icons/
│   └── images/
└── README.md
```

## Features

- Semantic HTML structure
- Responsive layout for desktop, tablet, and mobile
- Dynamic patient rendering with API fetch
- Patient profile, vital metrics, diagnosis table, lab results, and blood pressure chart
- Loading and error states
- Chart.js line chart for systolic and diastolic blood pressure trends

## Usage

1. Open `index.html` in a browser.
2. The dashboard fetches patient data from the configured API endpoint.
3. Jessica Taylor is displayed as the active patient.

## Notes

- If the API request fails, fallback data is used to ensure the dashboard still loads correctly.
- The chart and sections are populated dynamically from the patient data.
