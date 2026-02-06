import { Router } from "express";
import { createdTodo, deletedTodo, getTodo, upadtedTodo } from "./todos.service.js";

export const routes = Router()
routes.get('/api/get/todos', getTodo)
routes.post('/api/post/todos', createdTodo)
routes.put('/api/put/todos/:id', upadtedTodo)
routes.delete('api/deleted/todos.:id', deletedTodo)