import "dotenv/config"
import { defineConfig } from "drizzle-kit"

export default defineConfig({
	out: "./drizzle",
	schema: "./src/db/schema",
	dialect: "postgresql",
	dbCredentials: {
		// biome-ignore lint: This is definitely a string
		url: process.env.DATABASE_URL!,
	},
})
