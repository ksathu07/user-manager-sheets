# Simple User Manager (HTML + Google Sheets)

Mini CRUD web app built with *HTML + JavaScript + Google Apps Script* using a Google Sheet as the database.

## Features
- Add new users (Name, Email, Role)  
- View all users in a table  
- Update existing users by ID  
- Delete users by ID  

## Tech Stack
- Frontend: HTML + inline JavaScript (Apps Script HTML Service)  
- Backend: Google Apps Script (Code.gs)  
- Database: Google Sheet (Users sheet with ID, Name, Email, Role columns)

## How it works
1. User submits the form on index.html.  
2. google.script.run calls Apps Script functions (addUser, getUsers, updateUser, deleteUser).  
3. Apps Script reads/writes rows in the Users sheet and returns data to the page.

## Deployment
The project is deployed as a Google Apps Script *Web App* and used for learning the end‑to‑end flow:  
form → backend logic → Google Sheet → back to UI.