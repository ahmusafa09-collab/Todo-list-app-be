import {request, response} from "express"
import db from "../conn.js"

export async function getTodo (req = request, res = response) {
    try {
        const data = await db.todo.findMany()
        return res.status(200).json({
            message: "succses get todo", data
        })


    } catch (error) {
        return res.error(500), json({
            message: "invalid det data todo", res
        })
    }
}



export const deletedTodo = async (req = request, res = response) => {
    try {

        const {id} = req.params
        const intId = parseInt(id)

        const res = await db.todo.delete({
            where: {
                // id : id.params.id
                id: intId
            }
        })

        return res.status(200).json({
            message: "deleted succes", res
        })


    } catch (error) {
        console.error(error.message)
        return res.error(500).json({
            message: "invalid delete data todos", res
        })
    }
}



export const upadtedTodo = async (req = request, res = reponse) => {
    try {
        const { name_todo, price, status } = req.body;
        const { id } = req.params;

        if( !name_todo && !price) {
            return req.status(401).json({
                message: "input is required"
            })
        }

        const result = await db.todo.update({
            where: {id},
            data: {name_todo, price, status}
        })

        return res.status(500).json({
            message: error.message
        })

    } catch (error) {
        
    }
}

export const createdTodo = async (req = request, res = response) => {
    try {
        const { name_todo, status =false, price} = req.body

        if(!name_todo && !price) {
            return res.status(401).json({
                message: "input required"
            })
        }

        const result = await db.todo.create({
            data: {
                name_todo, status, price
            }
        })

        return res.status(200).json({
            message: 'created succes',result
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
}