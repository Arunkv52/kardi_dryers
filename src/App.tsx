import './App.css'
import KardiWelcomeChatbot from './components/KardiWelcomeChatbot'
import Route from './routes/route'
import StickyImg from './assets/25-LOGO_2.jpg'



const App = () => {
  return (
    <>
      <Route />
      <KardiWelcomeChatbot/>
      <div className="sticky-logo w-37.5 md:fixed fixed md:top-100 top-150 right-0">
        <img src={StickyImg} alt="" />
      </div>
    </>
  )
}


export default App