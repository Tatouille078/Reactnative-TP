export let user = null;
let registeredUser = null;

let tasks = [];

export const signup = (email, password) => {
  registeredUser = { email, password };
};

export const login = (email, password) => {
  if (
    registeredUser &&
    registeredUser.email === email &&
    registeredUser.password === password
  ) {
    user = { email };
    return true;
  }
  return false;
};

export const logout = () => {
  user = null;
};

export const addTask = (title) => {
  tasks.push({ id: Date.now(), title });
};

export const getTasks = () => tasks;