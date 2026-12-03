// watch out for js import err


import { defineConfig } from 'vite'
import path from 'node:path'

export default defineConfig({
  
  // โฟลเดอร์ที่มี index.html (แก้ให้ตรงกับที่คุณวางไว้จริง)
  root: path.resolve(__dirname, '../srcs/html'),

  // public อยู่นอก root จึงต้องชี้เอง
  publicDir: path.resolve(__dirname, 'public'),

  build: {
    // ผลลัพธ์หลัง build (ตัวอย่าง: frontend/dist)
    outDir: path.resolve(__dirname, '../dist'),
    emptyOutDir: true,
  },

  server: {
    port: 5173,
    // ถ้า backend เป็น Flask (ผมเดาจากชื่อ app-route.py) ให้ส่งต่อ request ไปที่มัน
    proxy: {
      '/api': 'http://127.0.0.1:5000',
    },
  },
})