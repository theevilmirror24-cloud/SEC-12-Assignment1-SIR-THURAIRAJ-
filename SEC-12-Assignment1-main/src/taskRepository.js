const fs = require("fs/promises");
const path = require("path");

const filePath = path.join(__dirname, "..", "data", "tasks.json");

async function loadTasks() {
	try {
		const data = await fs.readFile(filePath, "utf-8");
		return JSON.parse(data);
	} catch (error) {
		return [];
	}
}

async function saveTasks(tasks) {
	const json = JSON.stringify(tasks, null, 2);
	await fs.writeFile(filePath, json);
}

module.exports = {
	loadTasks,
	saveTasks,
};
