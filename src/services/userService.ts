import api from "./api";

export interface User { //Interface es una etiqueta 
  id: number
  nombre : string
  email : string
  creadoEn?: string //El signo de pregunta lo hace opcional 
  createAt?: string   
}

//Listar usuarios
export const getUsers = async() : Promise<User[]> => { 
  const{ data } = await api.get('/users') //en data axios genera la respuesta 
  return data 
}

//Recuperar por ID

export const getUserById = async (id: number): Promise<User | undefined> => {
  try{
    const {data} = await api.get (`/users/${id}`)
    return data
  }catch{
    const all = await getUsers()
    return all.find(u =>u.id === id )
  }
}

//Crear usuario
export const createUsers = async (payload: {nombre: string; email: string}) => {
  const {data} = await api.post ('/users',payload)
}

//Editar usuario
export const updateUser = async(id: number,payload: {nombre: string; email: string} )=> {
  const {data} = await api.put (`/users/${id}`,payload)
  return data
}

//Eliminar un usuario

export const deleteUser = async (id:number) => {
  const {data} = await api.delete (`/users/${id}`)
  return data
} 