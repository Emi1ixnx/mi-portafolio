import app from './app.js'

const PUERTO = 3001

app.listen(PUERTO, () => {
  console.log(`Servidor listo en http://localhost:${PUERTO}`)
})