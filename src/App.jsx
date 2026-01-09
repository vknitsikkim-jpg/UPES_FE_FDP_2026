import { updateuser } from "./Redux/slices/userslice"
import { useDispatch, useSelector } from "react-redux";

function App() {
  //function to update user
  const dispatch =useDispatch();
  const {user} = useSelector((state) => state.user)
  

  return (
    <>
      <h1 className="text-red-900 font-semibold text-center mt-10 ml-50">Learning Tailwind CSS</h1>
      <h2>{user.name}</h2>
      <h2>{user.email}</h2>
      <button
      className="border-2 border-black cursor-pointer"
       onClick={() => dispatch(updateuser({name: "new name" , email :"dummy@gmail.com"}))}>Update User</button>

    </>
  )
}

export default App
