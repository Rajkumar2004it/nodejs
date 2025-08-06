var users = [
   {
        username: "vighnesh",
        password: "vig123",
        phone: "7013666792",
        email:"vighnesh@gmail.com"
    },
    {
        username: "raviteja",
        password: "rav123",
        phone: "7013666788",
        email:"ravi@gmail.com"
    },
    {
        username: "rakesh",
        password: "rak123",
        phone: "7013666789",
        email:"rakesh@gmail.com"
    },
    {
        username: "charan",
        password: "cha123",
        phone: "7013666790",
        email:"charan@gmail.com"
    },
   
    {
        username: "suresh",
        password: "sur123",
        phone: "7013666794",
        email:"suresh@gmail.com"
    },

];
function getUsers(){
    return users;
}

exports.get=getUsers;