# CSV Import & Age Distribution Project

This Node.js project imports a CSV file into a PostgreSQL database and prints the **age distribution** in a neat table.

---

## **Features**

- Import user data from a CSV file.
- Store data in PostgreSQL (`users` table with JSON support for addresses and additional info).
- Print age distribution in groups: `<20`, `20-40`, `40-60`, `>60`.
- Simple and clean console output.

---

## **Prerequisites**

- Node.js v18+ installed
- PostgreSQL installed and running
- CSV file ready (path specified in `.env`)

---

## **Project Setup**

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd <your-repo-folder>
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up PostgreSQL

Connect as `postgres` and run:

```sql
-- Create database and user
CREATE DATABASE csv_import;
CREATE USER csv_user WITH PASSWORD 'csv_pass';
GRANT ALL PRIVILEGES ON DATABASE csv_import TO csv_user;

-- Connect to the database
\c csv_import

-- Create table
CREATE TABLE public.users (
  id serial PRIMARY KEY,
  "name" varchar NOT NULL,
  age int4 NOT NULL,
  address jsonb,
  additional_info jsonb
);

-- Grant privileges on table and sequence
GRANT ALL PRIVILEGES ON TABLE public.users TO csv_user;
GRANT USAGE, SELECT, UPDATE ON SEQUENCE public.users_id_seq TO csv_user;
```

> Tip: You can also export your database schema from the original PC and run it on a new PC using `psql -f schema.sql`.

---

### 4. Configure `.env`

Create a `.env` file in the project root:

```
DB_USER=csv_user
DB_PASSWORD=csv_pass
DB_HOST=localhost
DB_PORT=5432
DB_NAME=csv_import
CSV_PATH=C:\Users\<your-user>\Documents\Kelp\users_sample.csv
BATCH_SIZE=100
```

> Make sure `CSV_PATH` points to the correct CSV file on the new PC.

---

### 5. Run the project

```bash
node src/index.js
```

You should see a table like this in the console:

```
┌──────────┬───────┬───────────┐
│ Age Range│ Count │ Percentage│
├──────────┼───────┼───────────┤
│ <20      │ 123   │ 12.30%    │
│ 20-40    │ 456   │ 45.60%    │
│ 40-60    │ 321   │ 32.10%    │
│ >60      │ 100   │ 10.00%    │
└──────────┴───────┴───────────┘
```

---

### **Notes**

- Make sure PostgreSQL service is running.
- Grant **sequence privileges** for `serial` columns, otherwise inserts will fail.
- Batch size for CSV import is configurable via `.env`.

---

### **Actual Output**: 

![alt text](image.png)