const { loadTasks, saveTasks } = require("./taskRepository");

const ALLOWED_PRIORITIES = ["low", "medium", "high"];

function normalizePriority(priority) {
	const p = String(priority || "medium").toLowerCase();
	if (!ALLOWED_PRIORITIES.includes(p)) {
		throw new Error('Invalid priority. Use: "low", "medium", "high".');
	}
	return p;
}

function getNextId(myTasks) {
	if (myTasks.length === 0) return 1;

	let maxId = 0;
	for (let t of myTasks) {
		if (t.id > maxId) maxId = t.id;
	}
	return maxId + 1;
}

// ===== addTask =====
async function addTask(title, priority) {
	const myTasks = await loadTasks();
	const task = {
		id: getNextId(myTasks),
		title: title,
		completed: false,
		priority: normalizePriority(priority),
		createdAt: new Date().toISOString()
	};
	myTasks.push(task);
	await saveTasks(myTasks);
	return task;
}

// ===== listTasks =====
async function listTasks(filter = { status: "all", priority: null }) {
	const myTasks = await loadTasks();
	let filtered = myTasks;

	// filter by status
	if (filter.status === "completed") filtered = filtered.filter(t => t.completed);
	if (filter.status === "pending") filtered = filtered.filter(t => !t.completed);

	// filter by priority
	if (filter.priority) filtered = filtered.filter(t => t.priority === filter.priority);

	// sort by id ascending
	return filtered.sort((a, b) => a.id - b.id);
}

// ===== markDone =====
async function markDone(id) {
	const myTasks = await loadTasks();
	let updatedTask = null;

	const newTasks = myTasks.map(t => {
		if (t.id === id) {
			updatedTask = { ...t, completed: true };
			return updatedTask;
		}
		return t;
	});

	await saveTasks(newTasks);
	return updatedTask;
}

// ===== deleteTask =====
async function deleteTask(id) {
	const myTasks = await loadTasks();
	const taskToRemove = myTasks.find(t => t.id === id);
	if (!taskToRemove) return null;

	const newTasks = myTasks.filter(t => t.id !== id);
	await saveTasks(newTasks);
	return taskToRemove;
}

module.exports = { addTask, listTasks, markDone, deleteTask };
