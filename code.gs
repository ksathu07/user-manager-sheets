const SHEET_NAME = 'Users';
function getSheet() {
return SpreadsheetApp.getActive().getSheetByName(SHEET_NAME);
}
// Create user
function addUser(user) {
const sheet = getSheet();
const lastRow = sheet.getLastRow();
const newId = lastRow; // simple ID = row number
sheet.appendRow([newId, user.name, user.email, user.role]);
return 'User added with ID: ' + newId;
}
// Read all users
function getUsers() {
const sheet = getSheet();
const data = sheet.getDataRange().getValues();
const users = [];
for (let i = 1; i < data.length; i++) { // skip header
const row = data[i];
users.push({
id: row[0],
name: row[1],
email: row[2],
role: row[3]
});
}
return users;
}
// Update user
function updateUser(user) {
const sheet = getSheet();
const data = sheet.getDataRange().getValues();
for (let i = 1; i < data.length; i++) {
if (String(data[i][0]) === String(user.id)) {
sheet.getRange(i + 1, 2).setValue(user.name);
sheet.getRange(i + 1, 3).setValue(user.email);
sheet.getRange(i + 1, 4).setValue(user.role);
return 'User updated: ' + user.id;
}
}
return 'User not found';
}
// Delete user
function deleteUser(id) {
const sheet = getSheet();
const data = sheet.getDataRange().getValues();
for (let i = 1; i < data.length; i++) {
if (String(data[i][0]) === String(id)) {
sheet.deleteRow(i + 1);
return 'User deleted: ' + id;
}
}
return 'User not found';
}
// Serve the HTML page
function doGet() {
return HtmlService.createHtmlOutputFromFile('index');
}