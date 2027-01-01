function success(data){
    return{status:"success",data}
}

function error(message){
    return{status:"Error",message}
}

module.exports={success,error}