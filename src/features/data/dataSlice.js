import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  title: "Мой Redux проект",
  description: "Данные выводятся напрямую из Redux Store",
  students: ["Aigerim", "Ali", "Nursultan"]
}

const dataSlice = createSlice({
  name: 'data',
  initialState,
  reducers: {}
})

export default dataSlice.reducer
