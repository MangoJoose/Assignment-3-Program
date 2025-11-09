import { Pool } from 'pg';
const PORT = 5432
import "dotenv/config";

// I used .env to store my own database login and information and keep it private from github.
// replace process.env.* with other credentials to connect with a different database on a different machine
export const pool = new Pool({ 
    user: process.env.PG_USER,
    host: process.env.PG_HOST,
    database: process.env.PG_DB,
    password: process.env.PG_PASSWORD,
    port: PORT,
});

export async function getAllStudents() {
    const query = `SELECT * FROM students`;
    const res = await pool.query(query);
    return res.rows;
}

export async function addStudent(fname, lname, email) {
    const query = `
    INSERT INTO students (first_name, last_name, email)
    VALUES ($1, $2, $3)
    RETURNING *;
    `;

    const values = [fname, lname, email];
    const res = await pool.query(query, values);
    console.log("New student added:", res.rows[0]);

    return res.rows[0];
}

export async function updateStudentEmail(id, email) {
    const query = `
    UPDATE students
    SET email = $1
    WHERE student_id = $2
    RETURNING *;
    `;

    const values = [email, id];
    const res = await pool.query(query, values);
    console.log("Email Updated:", res.rows[0]);

    return res.rows[0];
}

export async function deleteStudent(id) {
    const query = `DELETE FROM students WHERE student_id = $1 RETURNING *;`;
    const value = [id];
    const res = await pool.query(query, value);
    console.log("Student Delted", res.rows[0]);

    return res.rows[0];
}