import { commonApi } from "./commonApi"
import { serverUrl } from "./serverUrl"


export const registerApi = async(reqBody)=>{
  return await commonApi('POST',`${serverUrl}/register`,reqBody,"")
}

export const loginApi = async(reqBody)=>{
  return await commonApi('POST',`${serverUrl}/login`,reqBody,"")
}

export const addProjectApi =async(reqBody,reqHeader)=>{
  return await commonApi('POST',`${serverUrl}/add-project`,reqBody,reqHeader)
}

//home project
export const homeProjectApi = async()=>{
  return await commonApi('GET',`${serverUrl}/home-project`,"","")
}

//ALL PROJECT
export const allProjectApi =async(searchKey)=>{
  return await commonApi('GET',`${serverUrl}/all-project?search=${searchKey}`,"","")
}

//api for user project
export const userProjectApi =async(reqHeader)=>{
  return await commonApi('GET',`${serverUrl}/user-project`,"",reqHeader)

}

//delete user api
export const removeUserProjectApi =async(id)=>{
  return await commonApi('DELETE',`${serverUrl}/remove-userProject/${id}`,{},"")
}

//api to edit project

export const editUserProjectApi =async(id,reqBody,reqHeader)=>{
  return await commonApi('PUT',`${serverUrl}/edit-project/${id}`,reqBody,reqHeader)
}

//api to update project
export const profileUpdateProjectApi =async(reqBody,reqHeader)=>{
  return await commonApi('PUT',`${serverUrl}/update-profile`, reqBody, reqHeader)
}