import "./App.css"
import Navigation from "./components/Navigation/Navigation";
import ContactHeader from "./ContactHeader/ContactHeader";
import ContactForm from "./ContactForm/ContactForm";

function App(){
  return(
    <div>
      <Navigation />
      <main className="main_container">
      <ContactHeader />
      <ContactForm />
      </main>
    </div>
   
  );
};


export default App;