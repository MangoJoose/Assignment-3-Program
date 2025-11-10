Installation Instructions:
(If you don't have it already, install node at https://nodejs.org/en)
npm install

Run Instructions:
1. Go to file directory in command prompt
2. run `node server.js`
3. Go to `http://localhost:5000`

My program connects to a database and updates it, without reinitializing values. (Persistent values)
My approach is using a frontend to allow the user to perform all required actions within a webpage,
as the webpage communicates with the backend using API calls which communicates with the database.

All database operations are in db.js
server.js contains server javascript that calls database functions based on API operations from the frontend
index.html handles the webpage
main.js contains the javascript associated with index.html

Video Link: https://youtu.be/rB_Ampk4VUU