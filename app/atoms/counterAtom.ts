import axios from "axios";
import { atom } from "jotai"

export const counterAtom = atom(0)

export const dataAtom = atom([]);

export const getAtom = atom(
  null,
  async (_, set) => {
    const { data } = await axios.get("https://69622847d9d64c761907166b.mockapi.io/todo")
    set(dataAtom, data)
  }
)

export const deleteAtom = atom(
  null,
  async (get:any, set:any, id:any) => {
    try {
        await axios.delete(`https://69622847d9d64c761907166b.mockapi.io/todo/${id}`)
        set(getAtom)
    } catch (error) {
        console.error(error);
    }
  }
)
export const addAtom = atom(
  null,
  async (get:any, set:any, newUser) => {
    try {
        await axios.post(`https://69622847d9d64c761907166b.mockapi.io/todo`, newUser)
        set(getAtom)
    } catch (error) {
        console.error(error);
    }
  }
)

export const editAtom = atom(
  null,
  async (_, set, { id, ...data }) => {
    await axios.put(
      `https://69622847d9d64c761907166b.mockapi.io/todo/${id}`,
      data
    )
    set(getAtom)
  }
)

export const toggleAtom = atom(
  null,
  async (_, set, { id, status }) => {
    await axios.put(
      `https://69622847d9d64c761907166b.mockapi.io/todo/${id}`,
      { status }
    )
    set(getAtom)
  }
)
