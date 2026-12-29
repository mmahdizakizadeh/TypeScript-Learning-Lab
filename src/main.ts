import "./index.css";
import { v4 as uuidv4 } from "uuid";

type Item = {
  id: string;
  name: string;
  email: string;
};

const form = document.querySelector<HTMLFormElement>("#add-user-form");

const nameInput = document.querySelector<HTMLInputElement>("#name");

const emailInput = document.querySelector<HTMLInputElement>("#email");

const users = document.querySelector<HTMLDivElement>("#user-list");

const userList: Item[] = loadUsers();

userList.forEach(addUser);

form?.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!nameInput || !emailInput) return;

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();

  if (!name || !email) return;

  const userItem: Item = {
    id: uuidv4(),
    name,
    email,
  };

  userList.push(userItem);

  if (!saveUsers()) {
    userList.pop();
    return;
  }

  addUser(userItem);

  form.reset();
});

function addUser(item: Item): void {
  if (!users) return;

  const container = document.createElement("div");

  const nameElement = document.createElement("p");
  const emailElement = document.createElement("p");

  nameElement.textContent = item.name;
  emailElement.textContent = item.email;

  container.append(nameElement, emailElement);

  container.classList.add(
    "p-6",
    "bg-slate-600",
    "rounded-md",
    "text-center",
    "text-slate-200",
  );

  users.append(container);
}

function saveUsers(): boolean {
  try {
    localStorage.setItem("items", JSON.stringify(userList));
    return true;
  } catch {
    window.alert("Unable to save user data in this browser.");
    return false;
  }
}

function isItem(value: unknown): value is Item {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const item = value as Record<string, unknown>;

  return (
    typeof item.id === "string" &&
    typeof item.name === "string" &&
    typeof item.email === "string"
  );
}

function loadUsers(): Item[] {
  try {
    const data = localStorage.getItem("items");

    if (data === null) return [];

    const parsedData: unknown = JSON.parse(data);

    if (!Array.isArray(parsedData)) return [];

    return parsedData.filter(isItem);
  } catch {
    return [];
  }
}
