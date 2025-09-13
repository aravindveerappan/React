import React from "react"
import ReactDOM from "react-dom/client";
import "./index.css";


let menuItemList = [
    {name: "Apple", prize: 10, show:true, description:"Lorem ipsum is typically a corrupted version of De finibus bonorum et malorum, a 1st-century BC text by the Roman statesman and philosopher Cicero, with words altered, added, and removed to make it nonsensical and improper Latin. The first two words are the truncation of dolorem ipsum"},
    {name: "Orange", prize: 10, show:true, description:"Lorem ipsum is typically a corrupted version of De finibus bonorum et malorum, a 1st-century BC text by the Roman statesman and philosopher Cicero, with words altered, added, and removed to make it nonsensical and improper Latin. The first two words are the truncation of dolorem ipsum"},
    {name: "Graps", prize: 10, show:true, description:"Lorem ipsum is typically a corrupted version of De finibus bonorum et malorum, a 1st-century BC text by the Roman statesman and philosopher Cicero, with words altered, added, and removed to make it nonsensical and improper Latin. The first two words are the truncation of dolorem ipsum"},
    {name: "Sugar", prize: 10, show:false, description:"Lorem ipsum is typically a corrupted version of De finibus bonorum et malorum, a 1st-century BC text by the Roman statesman and philosopher Cicero, with words altered, added, and removed to make it nonsensical and improper Latin. The first two words are the truncation of dolorem ipsum"},
    {name: "Banana", prize: 10, show:true, description:"Lorem ipsum is typically a corrupted version of De finibus bonorum et malorum, a 1st-century BC text by the Roman statesman and philosopher Cicero, with words altered, added, and removed to make it nonsensical and improper Latin. The first two words are the truncation of dolorem ipsum"},
    {name: "Corn", prize: 10, show:false, description:"Lorem ipsum is typically a corrupted version of De finibus bonorum et malorum, a 1st-century BC text by the Roman statesman and philosopher Cicero, with words altered, added, and removed to make it nonsensical and improper Latin. The first two words are the truncation of dolorem ipsum"},
]
function App(){
    return(<div className="container">
    <Header/>
    <Main/>
    <Footer/>
    </div>)
}

function Header(){
    return(<>
        <header className="project_title">
           <h1>Project Title</h1>
        </header>
    </>)
}

function Main(){
    return (<>
    <main>
        {menuItemList.map((menu,index)=>(
          (menu.show && <Menu product={menu} key={index}/>)
        ))}
    </main>
    </>)
}

function Footer(){
    return (<>
    <footer>
        {new Date().toDateString()} Powered By Project Title
    </footer>
    </>)
}


function Menu({product}){
    return (<>
        <h2>{product.name}</h2>
        <p>{product.description}</p>
        {product.show && <>
        <p style={{textAlign:'end', padding: '0.2rem',background:'yellow'}}>{product.prize}</p>
        <button>Book Now</button>
        </>}
        <hr/>
    </>)
}

const Root = ReactDOM.createRoot(document.getElementById("root"));
Root.render(<React.StrictMode><App/></React.StrictMode>);

