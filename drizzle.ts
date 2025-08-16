// import { drizzle } from "drizzle-orm/node-postgres";
// import { Pool } from "pg";
// import * as schema from "./schema";

// const pool = new Pool({
//   host: process.env.PGHOST!,
//   port: 5432,
//   user: process.env.PGUSER!,
//   password: process.env.PGPASSWORD!,
//   database: process.env.PGDATABASE!,
//   ssl: true,
// });

// export const db = drizzle(pool, { schema });




import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

const pool = new Pool({
  host: process.env.PGHOST!,
  port: 5432,
  user: process.env.PGUSER!,
  password: process.env.PGPASSWORD!,
  database: process.env.PGDATABASE!,
  ssl: true,
});

export const db = drizzle(pool, { schema });










// // import { drizzle } from 'drizzle-orm/node-postgres';
// // import { Pool } from 'pg';

// // const pool = new Pool({
// //   connectionString: process.env.DATABASE_URL, // from .env or Vercel env
// // });

// // export const db = drizzle(pool);

// import { drizzle } from "drizzle-orm/node-postgres";
// import { Pool } from "pg";

// import * as schema from "./schema";

// const pool = new Pool({
//   connectionString: process.env.DATABASE_URL,
// });

// export const db = drizzle(pool, { schema });
