"use client"

import { useAtom } from "jotai"
import { addAtom, counterAtom, dataAtom, deleteAtom, editAtom, getAtom, toggleAtom } from "../atoms/counterAtom"
import { useEffect, useState } from "react"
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

export default function Counter() {
  const [count, setCount] = useAtom(counterAtom)
  const [data] = useAtom(dataAtom)
  const [,getTodo] = useAtom(getAtom)
  const [,deleteTodo] = useAtom(deleteAtom)
  const [,addTodo] = useAtom(addAtom)
  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [editName, setEditName] = useState('')
  const [editAge, setEditAge] = useState('')
  const [editId, setEditId] = useState<string | null>(null)
  const [,editTodo] = useAtom(editAtom)
  const [, toggleStatus] = useAtom(toggleAtom)
  const handleAdd = () => {
    addTodo({ name, age, status: false })
    setName('')
    setAge('')
  }
  const handleEdit = () => {
    if (!editId) return
    editTodo({ id: editId, name: editName, age: editAge })
  }
  useEffect(() => {
    getTodo()
  }, [])
  return (
    <div>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
      <div className="flex items-start gap-[10px] flex-col p-[20px]">
            <Input className='w-[400px]' value={name} onChange={e => setName(e.target.value)} placeholder="Name" />
            <Input className='w-[400px]' value={age} onChange={e => setAge(e.target.value)} placeholder="Age" />
            <button onClick={handleAdd} className='px-[20px] py-[10px] dark:text-black dark:hover:text-white bg-white border rounded-[10px] hover:bg-black hover:text-white transition'>Add</button>
            </div>
      <div className="flex items-center justify-start gap-[30px] flex-wrap p-[20px]">
      {data?.map((e: any) => (
        <div className="border border-gray-400 w-[300px] p-[20px] h-[170px] text-[20px] rounded-[10px]">
        <div key={e.id}>
          <h1>Name: {e.name}</h1>
          <h3 className='text-[16px]'>Age: {e.age}</h3>
          <h1 className="text-[16px]">Status: <span style={{color: e.status ? 'blue' : 'red'}}>{e.status ? 'Active' : 'Inactive'}</span></h1>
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
         <input
      type="checkbox"
      checked={e.status}
      onChange={(event) =>
        toggleStatus({
          id: e.id,
          status: event.target.checked
        })
      }
    />
                  </div>
        </div>
      </div>
      ))}
      </div>
    </div>
  )
}
