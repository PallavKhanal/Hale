  import heroImg from "../assets/heroImg.png" ;
  import "../CSS/Hero.css";
  import "../CSS/DataCard.css"
  import "../CSS/BodyFatSection.css"
  import { useNavigate } from "react-router-dom";
  import DonationSection from "../components/DonationSection.jsx";
  import Footer from "../components/Footer.jsx";
  import BodyFatCalculator from "../components/BodyFatCalculator.jsx";

   
   export default function Home(){

    const navigate = useNavigate();

    function goToPlan(){
        navigate("/plan");
    }
    function handleStartWorkout(){
            navigate("/startexe");
        }
        return(
        <div>   
            <div className="hero-container">
                <div className="hero-container-left">
                     <h1 className="hero-container-left-title">Hi! Welcome to Hale</h1>
                     <h3 className="hero-container-left-motto">Your Fitness Coach</h3> 
                     <p className="hero-container-left-desription">
                        Hale is a modern fitness app designed to make staying healthy simple, 
                        personalized, and motivating. Whether you’re aiming to build muscle, 
                        lose weight, or just live a more active lifestyle, Hale gives you the 
                        tools you need to succeed. With customized workout plans, progress tracking, 
                        and smart nutrition guidance, Hale adapts to your goals and keeps you accountable 
                        every step of the way.
                     </p>
                    
                    <div className="hero-container-left-buttons">
                     <button className="hero-container-left-button1" onClick={handleStartWorkout}>Start a Workout</button>
                     <button className="hero-container-left-button2" onClick={goToPlan}>Build a plan</button>
                    </div>

                </div>

                <div className="hero-container-right">
                    <img className="hero-img" src={heroImg} alt="hero-image"/>
                </div>
            </div>    

                

            <div className="data-section">
  <div className="data-container">
    
    <div className="data-container-card">
      <h3 className="data-card-title">Personalized Fitness Plans</h3>
      <p className="data-card-description">
        Create custom workout, diet, cardio, and recovery plans tailored to your goals and lifestyle.
      </p>
    </div>

    <div className="data-container-card">
      <h3 className="data-card-title">Science-Backed Guidance</h3>
      <p className="data-card-description">
        Built using proven fitness principles to help you gain strength, build muscle, or lose fat effectively.
      </p>
    </div>

    <div className="data-container-card">
      <h3 className="data-card-title">All-in-One Platform</h3>
      <p className="data-card-description">
        Access everything in one place — workouts, meal ideas, cardio plans, and lifestyle tips.
      </p>
    </div>

    <div className="data-container-card">
      <h3 className="data-card-title">Future Updates Coming Soon</h3>
      <p className="data-card-description">
        We’re constantly improving — expect new features like progress tracking, analytics, and AI coaching in the near future.
      </p>
    </div>

    </div>
    </div>


            <div className="bodyFatSection">
                <BodyFatCalculator/>
                
            </div>      
            <DonationSection/>
            <Footer/>
        </div>
            
        )
    }