import ApiConfig from './ApiConfig'

export const getUserData = (endpoint)=>{
    return ApiConfig.get(endpoint)
    // console.log("Fetch working "+endpoint)
}

export const registerUser = (endpoint, payload) =>{
    return ApiConfig.post(endpoint,payload)
}

export const loginUser = (endpoint, payload) =>{
    return ApiConfig.post(endpoint,payload)
}

export const checkSeverity = (endpoint, payload) =>{
    return ApiConfig.post(endpoint,payload)
}