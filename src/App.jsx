import './App.css'
import ContactCard from './components/ContactCard'

function App() {

  return (
    <>
      <ContactCard
      img="./images/mr-whiskerson.png"
      name= "Mr. Whiskerson"
      phone="(212) 555-1234"
      email= "mr.whiskaz@catnap.meow"
    />
    <ContactCard
      img="./images/fluffykins.png"
      name="Fluffykins"
      phone="(212) 555-2345"
      email="fluff@me.com"
    />
    <ContactCard
      img="./images/felix.png"
      name="Felix"
      phone="(212) 555-4567"
      email="thecat@hotmail.com"
    />
    <ContactCard
      img="./images/pumpkin.png"
      name="Pumpkin"
      phone="(0800) CAT KING"
      email="pumpkin@scrimba.com"
    />
    </>
  )
}

export default App
