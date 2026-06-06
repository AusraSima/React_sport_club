import './App.css'
import { Route, Routes } from 'react-router'
import HomePage from './components/HomePage'
import NavBar from './components/NavBar'
import { useEffect, useState } from 'react';
import { getAllData } from './services/get';
import MembersList from './components/MembersList';
import EditMember from './components/EditMember';
import Member from './components/Member';
import NewMemberRegistration from './components/NewMemberRegistration';


function App() {
  const [members, setBooks] = useState([]);

  const fetchbooks = async () => {
    const booksList = await getAllData();
    setBooks(booksList);
  };

  useEffect(() => {
    const getData = async () => {
      await fetchbooks();
    };
    getData();
  }, []);


  return (
    <>
    <NavBar/>
      <Routes>
        <Route path="/" element={<HomePage/>}/>
        <Route path='/memberslist' element={<MembersList members={members}/>}/>
        <Route path='/memberpage/:id' element={<Member />} />
        <Route path='/edit/:id' element={<EditMember/>} />
        <Route path='/registration' element={<NewMemberRegistration/>}/>
      </Routes>
    </>
  )
}

export default App
