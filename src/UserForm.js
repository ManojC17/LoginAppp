// import React, { useEffect, useState } from "react";
// import axios from "axios";

// function UserForm() {
//   const [books, setBooks] = useState([]);
//   const[newBook,setnewBook]=useState({id:"",title:"",author:"",isbn:"",publishedDate:""});
//  const handleChange=(e)=>{
//   const {name,value}=e.target;
//   setnewBook({...newBook,[name]:value})
//  };
//  const handleAdd=(e)=>{
//   setBooks([...books,newBook])
//     setnewBook({ id: "", title: "", author: "", isbn: "", publishedDate: "" }); 
//  }



//   return (
//     <div style={{ padding: "20px" }}>
//       <h1>📚 Book List</h1>
//       <ul>
//         {books.map((b) => (
//           <li key={b.id}>
//             <strong>{b.id}</strong> | {b.title} | {b.author} | ISBN: {b.isbn} | Published: {b.publishedDate}
//           </li>
//         ))}
//       </ul>

//       <h2>Add New Book</h2>
//       <input
//         type="number"
//         name="id"
//         placeholder="ID"
//         value={newBook.id}
//         onChange={handleChange}
//       />
//       <input
//         type="text"
//         name="title"
//         placeholder="Title"
//         value={newBook.title}
//         onChange={handleChange}
//       />
//       <input
//         type="text"
//         name="author"
//         placeholder="Author"
//         value={newBook.author}
//         onChange={handleChange}
//       />
//       <input
//         type="number"
//         name="isbn"
//         placeholder="ISBN"
//         value={newBook.isbn}
//         onChange={handleChange}
//       />
//       <input
//         type="date"
//         name="publishedDate"
//         placeholder="Published Date"
//         value={newBook.publishedDate}
//         onChange={handleChange}
//       />
//       <button onClick={handleAdd}>➕ Add Book</button>
//     </div>
//   );
// }

// export default UserForm;
import React, { useEffect, useState } from "react";
import axios from "axios";

function UserForm() {
  const [books, setBooks] = useState([]);
  const [newBook, setNewBook] = useState({
    id: "",
    title: "",
    author: "",
    isbn: "",
    publishedDate: ""
  });

  useEffect(() => {
    axios.get("http://localhost:9090/Books")
      .then(res => setBooks(res.data))
      .catch(err => console.log(err));
  }, []);

  const handleAdd = (e) => {
    e.preventDefault(); // prevent page reload
    axios.post("http://localhost:9090/Books", newBook)
      .then(res => {
        // reload books
        return axios.get("http://localhost:9090/Books")
      })
      .then(res => setBooks(res.data))
      .catch(err => console.log(err));
    
    // clear form
    setNewBook({ id: "", title: "", author: "", isbn: "", publishedDate: "" });
  };

  return (
    <div>
      <h1>Book List</h1>
      <ul>
        {books.map(b => (
          <li key={b.id}>
            {b.id} | {b.title} | {b.author} | {b.isbn} | {b.publishedDate}
          </li>
        ))}
      </ul>

      <h2>Add Book</h2>
      <form onSubmit={handleAdd}>
        <input name="id" placeholder="ID" value={newBook.id} onChange={e => setNewBook({...newBook, id: e.target.value})} />
        <input name="title" placeholder="Title" value={newBook.title} onChange={e => setNewBook({...newBook, title: e.target.value})} />
        <input name="author" placeholder="Author" value={newBook.author} onChange={e => setNewBook({...newBook, author: e.target.value})} />
        <input name="isbn" placeholder="ISBN" value={newBook.isbn} onChange={e => setNewBook({...newBook, isbn: e.target.value})} />
        <input name="publishedDate" placeholder="Published Date" value={newBook.publishedDate} onChange={e => setNewBook({...newBook, publishedDate: e.target.value})} />
        <button type="submit">Add</button> {/* no onClick here */}
      </form>
    </div>
  );
}

export default UserForm;
