import mongoose from 'mongoose'

export const connect_db = async ()=>{
    try {
        const DB_SERVER = process.env.DB_SERVER
        await mongoose.connect(DB_SERVER)
        console.log('connection to database successful');
        
    } catch (error) {
        console.log('failed to connect to database',error)
        process.exit(1)
    }
}
