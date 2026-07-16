import axios from "axios";

export  async function signup( name, email, password){
    try{
        const response = await axios.post("http://localhost:5057/api/auth/signup", {
            name,
            email,
            password
        });
        return{success : true , data : response.data}
    }
    catch(error){
        if(error.response){
            return{ success : false , data: error.response.data , status : error.response.status}
        }
            return{ success : false , data: {message: "Unable to connect to server"}};
    }
}


export async function login(email, password) {
  try {
    const response = await axios.post("http://localhost:5057/api/auth/login", {
      email,
      password
    });
    return { success: true, data: response.data };
  } catch (error) {
    if (error.response) {
      return { success: false, data: error.response.data, status: error.response.status };
    }
    return { success: false, data: { message: "Unable to connect to server." } };
  }
}