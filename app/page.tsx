'use client'
import * as React from 'react'
import { useAddTodoMutation, useDeleteTodoMutation, useEditTodoMutation, useGetTodosQuery } from './services/pokemon'
import { Button } from "@/components/ui/button"

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import './globals.css'

export default function App() {
  const { data, isError, isLoading } = useGetTodosQuery(undefined)
  const [deleteTodo] = useDeleteTodoMutation()
  const [addTodo] = useAddTodoMutation()
  const [editTodo] = useEditTodoMutation()

  const [name, setName] = React.useState('')
  const [age, setAge] = React.useState('')
  const [editName, setEditName] = React.useState('')
  const [editAge, setEditAge] = React.useState('')
  const [editId, setEditId] = React.useState<string | null>(null)

  const handleAdd = () => {
    addTodo({ name, age, status: false })
    setName('')
    setAge('')
  }

  const handleEdit = () => {
    if (!editId) return
    editTodo({ id: editId, name: editName, age: editAge })
  }

  if (isLoading) return <div>Loading...</div>
  if (isError) return <div>Error</div>

  return (
    <div className="App">
      <div className="flex items-start gap-[10px] flex-col p-[20px]">
      <Input className='w-[400px]' value={name} onChange={e => setName(e.target.value)} placeholder="Name" />
      <Input className='w-[400px]' value={age} onChange={e => setAge(e.target.value)} placeholder="Age" />
      <button onClick={handleAdd} className='px-[20px] py-[10px] dark:text-black dark:hover:text-white bg-white border rounded-[10px] hover:bg-black hover:text-white transition'>Add</button>
      </div>


<div className="flex items-center justify-start gap-[30px] flex-wrap p-[20px]">
      {data?.map((e: any) => (
        <div className="border border-gray-400 w-[300px] p-[20px] h-[150px] text-[20px] rounded-[10px]">
        <div key={e.id}>
          <h1>Name: {e.name}</h1>
          <h3 className='text-[16px]'>Age: {e.age}</h3>
          <div className="flex items-center gap-[10px] mt-[10px]">
          <button className='text-[16px] px-[10px] py-[5px] rounded-[5px] text-white hover:bg-white border-white hover:border-red-600 hover:text-red-600 hover:border transition bg-red-600' onClick={() => deleteTodo(e.id)}>Delete</button>
          <Dialog>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                onClick={() => {
                  setEditId(e.id)
                  setEditName(e.name)
                  setEditAge(e.age)
                }}
                >
                Edit
              </Button>
            </DialogTrigger>

            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Edit todo</DialogTitle>
              </DialogHeader>

              <div className="grid gap-4">
                <div className="grid gap-3">
                  <Label>Name</Label>
                  <Input value={editName} onChange={e => setEditName(e.target.value)} />
                </div>
                <div className="grid gap-3">
                  <Label>Age</Label>
                  <Input value={editAge} onChange={e => setEditAge(e.target.value)} />
                </div>
              </div>

              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>
                <DialogClose asChild>
                  <Button onClick={handleEdit}>Save</Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
                  </div>
        </div>
      </div>
      ))}
      </div>
      </div>
  )
}
