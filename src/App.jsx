import { useState } from "react";
import AddNotBtn from "./widgets/addnotBtn/addnotBtn";
import Main from "./widgets/Main/Main";
import NavBar from "./widgets/NavBar/NavBar";



const App = () => {

  const [serachMode, setSearchMode] = useState(false);

  return (
    <>
      <NavBar serachMode={serachMode} setSearchMode={setSearchMode}/>
      <Main />
      <AddNotBtn />
    </>
  );
};
export default App;
