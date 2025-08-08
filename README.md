# Home Renovation Project Tracker

## Description
This is a simple web application built with HTML, CSS, and JavaScript to help users track their home renovation tasks.  
Users can add renovation tasks specifying the task name, room, and estimated cost. Tasks can be marked as completed or undone.  
All data is saved locally in the browser, so it persists across page refreshes.

## Features
- Add renovation tasks with task name, room, and cost.
- Mark tasks as completed or undo completion.
- Dynamic task list updates.
- Summary section showing total tasks, completed tasks, and total estimated cost.
- Data persistence using browser `localStorage`.

## How to Run
1. Download or clone this repository.
2. Open the `index.html` file in any modern web browser.
3. Use the input fields to add tasks and track progress.

## Technologies Used
- HTML5  
- CSS3  
- JavaScript (ES6)  
- Browser `localStorage` API for data persistence.

## How Data is Stored
All renovation task data is stored in the browser's `localStorage` as a JSON string under the key `renovationTasks`.  
This allows the tasks to persist between sessions on the same browser and device.

## Author
Ravali Reddy Chintapally
