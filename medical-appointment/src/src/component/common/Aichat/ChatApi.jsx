  
  
  
  
  
  export async function sendMessageToServer(message) {
    try{
      const res= await fetch( "https://jsonplaceholder.typicode.com/posts",{
method:"POST",
headers:{
         "Content-Type": "application/json",
},
body:JSON.stringify({
  title: "Medical Assistant",
          body:message,
          userId: 1,
})
 

      })
      if(!res.ok){
console.log("Req failed")
      }
      const data = await res.json()  ///when use () this mean do this fun and store the res in data .. for that we return data after this operation , if not write () the data variable will return name fun 
      console.log(data)
      return data
    }
    catch(error){
console.log("you have error named" , error)
    }
  }