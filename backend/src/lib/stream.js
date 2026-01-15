import {StreamChat} from 'stream-chat'
import 'dotenv/config'

const stream_api_key = process.env.STREAM_API_KEY;
const stream_secret_key = process.env.STREAM_API_SECRET;

const streamClient = StreamChat.getInstance(stream_api_key, stream_secret_key); // aclient to interact with the stream platform
export const UpsertStreamUsers = async (userData)=>{
    try {
        await streamClient.upsertUsers([userData]);
        return userData;
    } catch (error) {
        console.log(error);
    }
}

export const generateStreamToken = (userId) => {
  try {
    return streamClient.createToken(userId);
  } catch (error) {
    console.error("Error generating Stream token:", error);
  }
};
